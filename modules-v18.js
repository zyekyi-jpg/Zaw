// ===== js/modules-v18.js: Modular Extensions for v18.1 =====

function refreshTargetedSuite() {
  if (typeof renderPregnancySuite === 'function') renderPregnancySuite();
  if (typeof updateLastNursingSideBadge === 'function') updateLastNursingSideBadge();
  if (typeof checkAutoNightMode === 'function') checkAutoNightMode();
}

async function unlockWithBiometrics() {
  const errEl = document.getElementById('pinErrorMsg');
  try {
    const CapBio = window.Capacitor?.Plugins?.BiometricAuth || window.Capacitor?.Plugins?.NativeBiometric;
    if (CapBio) {
      await CapBio.verifyIdentity({
        reason: 'ရင်သွေးမှတ်တမ်း ဖွင့်ရန် လက်ဗွေဖြင့် အတည်ပြုပါ',
        title: 'Biometric Unlock'
      });
      document.getElementById('pinLockOverlay').style.display = 'none';
      showToast('👆 လက်ဗွေဖြင့် အောင်မြင်စွာ ဖွင့်ပြီးပါပြီ');
      return;
    }
    if (window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()) {
      const challenge = new Uint8Array(16);
      crypto.getRandomValues(challenge);
      let credIdB64 = store.settings?.webauthnCredId;
      if (!credIdB64) {
        const cred = await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: 'ရင်သွေးမှတ်တမ်း' },
            user: { id: new Uint8Array([1, 2, 3, 4]), name: 'parent@yinthway', displayName: 'Parent' },
            pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
            authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
            timeout: 30000
          }
        });
        if (cred) {
          store.settings.webauthnCredId = btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
          saveStore();
          document.getElementById('pinLockOverlay').style.display = 'none';
          showToast('👆 Biometric စနစ် ချိတ်ဆက်ပြီး ဖွင့်လှစ်ပြီးပါပြီ');
          return;
        }
      } else {
        const rawId = Uint8Array.from(atob(credIdB64), c => c.charCodeAt(0));
        const assertion = await navigator.credentials.get({
          publicKey: {
            challenge,
            allowCredentials: [{ type: 'public-key', id: rawId }],
            userVerification: 'required',
            timeout: 30000
          }
        });
        if (assertion) {
          document.getElementById('pinLockOverlay').style.display = 'none';
          showToast('👆 Biometric ဖြင့် ဖွင့်လှစ်ပြီးပါပြီ');
          return;
        }
      }
    }
    if (errEl) errEl.textContent = 'ℹ️ ဤစက်တွင် Biometric မရပါသဖြင့် ဂဏန်း ၄ လုံး PIN ဖြင့် ဖွင့်ပါ';
  } catch (e) {
    if (errEl) errEl.textContent = '⚠️ Biometric မအောင်မြင်ပါ — PIN နံပါတ် ရိုက်ထည့်ပါ';
  }
}

async function scheduleRepeatingNativeReminder(notifId, title, body, triggerAt, intervalMins, isRepeating) {
  const Cap = window.Capacitor;
  if (Cap?.Plugins?.LocalNotifications) {
    try {
      await Cap.Plugins.LocalNotifications.registerActionTypes({
        types: [{
          id: 'FEED_MED_ACTIONS',
          actions: [
            { id: 'ACTION_DONE', title: '✅ တိုက်ပြီး (Done)' },
            { id: 'ACTION_SNOOZE', title: '💤 10m Snooze' }
          ]
        }]
      });
      await Cap.Plugins.LocalNotifications.schedule({
        notifications: [{
          id: notifId,
          title,
          body,
          actionTypeId: 'FEED_MED_ACTIONS',
          schedule: isRepeating
            ? { at: triggerAt, every: 'hour', count: Math.max(1, Math.round(intervalMins / 60)) }
            : { at: triggerAt }
        }]
      });
      return;
    } catch (e) {}
  }
  if ('Notification' in window && Notification.permission === 'granted') {
    const delayMs = Math.max(1000, triggerAt.getTime() - Date.now());
    setTimeout(() => {
      try { new Notification(title, { body, icon: 'icons/icon-192.png' }); } catch (e) {}
    }, Math.min(delayMs, 2147483647));
  }
}

function registerRepeatingAlarmActionListeners() {
  const Cap = window.Capacitor;
  if (Cap?.Plugins?.LocalNotifications) {
    try {
      Cap.Plugins.LocalNotifications.addListener('localNotificationActionPerformed', (ev) => {
        const notifId = ev?.notification?.id;
        const alm = (store.customAlarms || []).find(a => a.notifId === notifId);
        if (!alm) return;
        if (ev.actionId === 'ACTION_DONE') markAlarmDone(alm.id);
        else if (ev.actionId === 'ACTION_SNOOZE') snoozeScheduledAlarm(alm.id, 10);
      });
    } catch (e) {}
  }
}

function handleWidgetQuickLogDeepLink() {
  try {
    const params = new URLSearchParams(window.location.search);
    const action = params.get('quicklog');
    if (!action) return;
    const child = getActiveChild();
    if (!child) return;
    const map = {
      feed: { type: 'မိခင်နို့တိုက်', detail: '⚡ Home Widget မှ တစ်ချက်နှိပ် မှတ်သားသည်' },
      pee: { type: 'ဆီးသွား', detail: '⚡ Home Widget မှ တစ်ချက်နှိပ် မှတ်သားသည်' },
      poop: { type: 'ဝမ်းသွား', detail: '⚡ Home Widget မှ တစ်ချက်နှိပ် မှတ်သားသည်' },
      sleep: { type: 'အိပ်စက်ချိန်', detail: '⚡ Home Widget မှ တစ်ချက်နှိပ် မှတ်သားသည်' }
    };
    if (map[action]) {
      child.dailyLogs = child.dailyLogs || [];
      child.dailyLogs.unshift({
        id: 'd_' + Date.now(),
        type: map[action].type,
        time: getNowDateTimeStr(),
        detail: map[action].detail
      });
      saveStore();
      renderDailyLogs();
      showToast(`⚡ Widget မှ "${map[action].type}" မှတ်တမ်းသွင်းပြီးပါပြီ!`);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } catch (e) {}
}

function calculateORSDose() {
  const wInput = document.getElementById('orsWeightKg');
  const child = getActiveChild();
  if (wInput && !wInput.value && child?.growthLogs?.length) {
    const lastW = child.growthLogs.slice().reverse().find(g => g.weight != null);
    if (lastW) wInput.value = lastW.weight;
  }
  const kg = parseFloat(wInput?.value) || 0;
  const plan = document.getElementById('orsSeverity')?.value || 'planA';
  const box = document.getElementById('orsResultBox');
  if (!box) return;
  if (plan === 'planC') {
    box.innerHTML = '<div class="alert-red">🚨 <strong>အရေးပေါ် (WHO Plan C):</strong> မျက်တွင်းချိုင့်ခြင်း၊ နုံးခွေခြင်း၊ ရေမသောက်နိုင်ခြင်းသည် ပြင်းထန်ရေဓာတ်ခန်းခြောက်မှု ဖြစ်ပါသည်။ အကြောဆေးသွင်းရန် နီးစပ်ရာ ဆေးရုံသို့ ချက်ချင်းသွားပါ!</div>';
    return;
  }
  if (kg <= 0) {
    box.innerHTML = 'ကိုယ်အလေးချိန် ထည့်သွင်းပါက WHO စံနှုန်း ORS ဓာတ်ဆားရည် တိုက်ရမည့် ပမာဏကို တွက်ချက်ပေးပါမည်။';
    return;
  }
  const ageM = child ? getAgeInMonths(child.dob) : 12;
  if (plan === 'planA') {
    const perStool = ageM < 24 ? '50 – 100 ml (လက်ဖက်ရည်ပန်းကန် တစ်ဝက်ခန့်)' : '100 – 200 ml (ဖန်ခွက်တစ်ဝက် မှ တစ်ခွက်)';
    box.innerHTML = `💧 <strong>WHO Plan A (အိမ်တွင်းကုသမှု):</strong> ဝမ်းတစ်ကြိမ်သွားပြီးတိုင်း ORS ဓာတ်ဆားရည် <strong>${perStool}</strong> ကို ဇွန်းဖြင့် ဖြည်းဖြည်းချင်း တိုက်ပါ။ မိခင်နို့ ဆက်တိုက်ပါ။`;
  } else {
    const min4h = Math.round(kg * 75);
    box.innerHTML = `⚠️ <strong>WHO Plan B (၄ နာရီအတွင်း ပြန်လည်ဖြည့်တင်းမှု):</strong> ${kg} kg အတွက် ပထမ ၄ နာရီအတွင်း ORS ဓာတ်ဆားရည် စုစုပေါင်း <strong>${min4h} ml</strong> (75 ml/kg) ကို အနည်းငယ်စီ မကြာခဏ တိုက်ပါ။ ၄ နာရီပြည့်လျှင် ပြန်စစ်ဆေးပါ။`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(handleWidgetQuickLogDeepLink, 400);
});
