// Supabase Edge Function: send-scheduled-reminders
// Triggered periodically via Supabase Cron (pg_cron) or external HTTP trigger

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const now = new Date().toISOString();

    // 1. Fetch pending notifications scheduled for now or earlier
    const { data: pendingNotifications, error: fetchErr } = await supabase
      .from('notifications')
      .select(`
        id,
        user_id,
        match_id,
        task_id,
        notification_type,
        scheduled_for,
        matches (
          opponent,
          match_date,
          match_time,
          stadium,
          competition,
          teams (
            name,
            category,
            clubs (
              name
            )
          )
        ),
        design_tasks (
          task_type,
          due_at
        )
      `)
      .eq('status', 'pending')
      .lte('scheduled_for', now);

    if (fetchErr) {
      throw fetchErr;
    }

    const processed = [];

    for (const notif of pendingNotifications || []) {
      const match = notif.matches;
      const task = notif.design_tasks;
      const team = match?.teams;
      const club = team?.clubs;

      // Fetch user email settings
      const { data: settings } = await supabase
        .from('notification_settings')
        .select('email, enabled')
        .eq('user_id', notif.user_id)
        .single();

      if (!settings || !settings.enabled || !settings.email) {
        await supabase
          .from('notifications')
          .update({ status: 'failed', error_message: 'User email disabled or not configured' })
          .eq('id', notif.id);
        continue;
      }

      const clubName = club?.name || 'Club';
      const teamName = team?.name || 'First Team';
      const opponent = match?.opponent || 'Opponent';
      const matchDate = match?.match_date || '';
      const matchTime = match?.match_time || '';
      const stadium = match?.stadium || 'TBD';
      const isYouth = team?.category === 'youth';

      const subject = isYouth
        ? `MatchFlow — Youth Match Design Reminder (${clubName})`
        : notif.notification_type === 'match_day_design'
        ? `MatchFlow — Match Day Design Reminder (${clubName})`
        : `MatchFlow — Match Design Reminder (${clubName})`;

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; background-color: #0A0C10; color: #FFFFFF; padding: 24px; border-radius: 12px;">
          <h2 style="color: #E50914; margin-top: 0;">🏆 MatchFlow Design Reminder</h2>
          <p>You have an upcoming match design task for <strong>${clubName}</strong> (${teamName}).</p>
          <hr style="border: 1px solid #1E2638; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse; color: #FFFFFF;">
            <tr><td style="padding: 8px; font-weight: bold; color: #8A99AD;">Club:</td><td>${clubName}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #8A99AD;">Team:</td><td>${teamName}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #8A99AD;">Opponent:</td><td>vs ${opponent}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #8A99AD;">Match Date & Time:</td><td>${matchDate} @ ${matchTime}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #8A99AD;">Stadium:</td><td>${stadium}</td></tr>
          </table>
          <hr style="border: 1px solid #1E2638; margin: 20px 0;" />
          <p style="font-size: 14px; color: #8A99AD;">This reminder was sent automatically by MatchFlow (Timezone: Asia/Riyadh).</p>
        </div>
      `;

      // If Resend API key is present, send real email
      let emailSuccess = true;
      let errorMsg = undefined;

      if (resendApiKey) {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: 'MatchFlow <notifications@matchflow.app>',
            to: settings.email,
            subject: subject,
            html: htmlBody,
          }),
        });

        if (!res.ok) {
          emailSuccess = false;
          errorMsg = await res.text();
        }
      }

      if (emailSuccess) {
        await supabase
          .from('notifications')
          .update({
            status: 'sent',
            sent_at: new Date().toISOString(),
          })
          .eq('id', notif.id);
        processed.push({ id: notif.id, status: 'sent' });
      } else {
        await supabase
          .from('notifications')
          .update({
            status: 'failed',
            error_message: errorMsg || 'Failed to dispatch email',
          })
          .eq('id', notif.id);
        processed.push({ id: notif.id, status: 'failed', error: errorMsg });
      }
    }

    return new Response(JSON.stringify({ success: true, processedCount: processed.length, details: processed }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
