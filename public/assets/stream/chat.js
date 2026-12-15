const germanMessages = [
  ['maru', 'guten abend chat'], ['luca', 'bin auch wieder da'], ['nora.exe', 'die blumen am mic 🥺'],
  ['mell_o', 'hab ich auch grad gesehen'], ['teeohne', 'sind die eigentlich echt?'],
  ['flauschi', 'warte mal'], ['luca', 'HAHAHA'], ['maru', 'dieser blick'],
  ['nora.exe', 'genau so guckt meine katze'], ['rikusnack', '😭😭'],
  ['mell_o', 'kann das wer clippen'], ['luca', 'schon dabei'], ['teeohne', 'bin kurz weg und dann das'],
  ['flauschi', 'der clip ist da'], ['nora.exe', 'bitte schick'], ['maru', 'ich kann nicht mehr'],
  ['luca', 'bin noch da'], ['mell_o', 'jetzt hab ich es gesehen'], ['maru', 'hahah genau'],
  ['teeohne', 'das war knapp'], ['nora.exe', 'eine runde noch'], ['flauschi', 'bin dabei'], ['luca', 'let’s go'],
];
const times = [.55, 1.9, 3.15, 3.49, 3.86, 5.45, 6.39, 7.85, 8.24, 9.85, 11.12, 11.64, 12.64, 13.2, 14.3, 15.6, 16.1, 17.4, 18.5, 19.3];
const germanLongMessages = [
  'die blumen am mic sind mir gerade erst aufgefallen, die passen richtig gut zu dem licht',
  'ich hab genau in dem moment hingeschaut und musste direkt lachen',
  'falls jemand den clip gemacht hat, schickt ihn bitte gleich noch mal in den chat',
  'ich bleib noch für eine runde, danach muss ich aber wirklich los',
  'bin seit einer weile im lurk und wollte jetzt doch noch kurz hallo sagen',
];
const germanEvents = [
  { type: 'sub', message: 'Hat gerade abonniert!' },
  { type: 'resub', message: 'Seit 6 Monaten abonniert!' },
  { type: 'subgift', message: 'Hat ein Abo verschenkt!' },
  { type: 'resub', message: 'Seit 12 Monaten abonniert!' },
];
const translations = {
  en: {
    messages: [
      'hey chat', 'i’m back too', 'the flowers on the mic 🥺', 'i just noticed too', 'are those real?',
      'wait a sec', 'HAHAHA', 'that look', 'my cat makes that exact face', '😭😭',
      'can someone clip that', 'already on it', 'i leave for one minute and this happens',
      'the clip is up', 'send it please', 'i can’t anymore', 'still here', 'okay now i see it',
      'hahah exactly', 'that was close', 'one more round', 'i’m in', 'let’s go',
    ],
    long: [
      'i only just noticed the flowers on your mic, they look so good with the lighting',
      'i looked up at exactly the right moment and immediately started laughing',
      'if anyone clipped that, could you drop the link in chat again for me?',
      'i’ll stay for one more round, then i really have to head out for the night',
      'i’ve been lurking for a while but wanted to pop in and say hi to everyone',
    ],
    events: ['Just subscribed!', 'Subscribed for 6 months!', 'Gifted a sub!', 'Subscribed for 12 months!'],
  },
  es: {
    messages: [
      'hola, chat', 'ya volví también', 'las flores del micro 🥺', 'yo también me acabo de fijar', '¿son de verdad?',
      'espera un segundo', 'JAJAJA', 'esa mirada', 'mi gato pone esa misma cara', '😭😭',
      '¿alguien puede hacer un clip?', 'ya estoy en eso', 'me voy un minuto y pasa esto',
      'ya está el clip', 'pásalo, porfa', 'no puedo más', 'sigo aquí', 'ahora sí lo veo',
      'jajaja tal cual', 'por poco', 'una ronda más', 'me apunto', '¡vamos!',
    ],
    long: [
      'me acabo de fijar en las flores del micro, quedan genial con esa luz',
      'miré justo en ese momento y no pude evitar soltar la risa delante de todos',
      'si alguien hizo el clip, ¿puede volver a pasar el enlace por el chat?',
      'me quedo una ronda más, pero después sí que me tengo que ir a dormir',
      'llevo un rato viendo el directo en silencio y quería pasar a saludar',
    ],
    events: ['¡Se acaba de suscribir!', '¡Lleva 6 meses de suscripción!', '¡Ha regalado una suscripción!', '¡Lleva 12 meses de suscripción!'],
  },
};
const requestedLanguage = document.documentElement.dataset.previewLanguage ?? new URLSearchParams(location.search).get('lang');
const previewMode = document.documentElement.dataset.previewMode ?? new URLSearchParams(location.search).get('mode');
if (previewMode === 'detail') document.documentElement.dataset.previewMode = 'detail';
const language = ['en', 'de', 'es'].includes(requestedLanguage) ? requestedLanguage : 'en';
const translation = translations[language];
document.documentElement.lang = language;
const messages = germanMessages.map(([username, message], index) => [username, translation?.messages[index] ?? message]);
const longMessages = translation?.long ?? germanLongMessages;
const events = germanEvents.map(({ type, message }, index) => ({ type, message: translation?.events[index] ?? message }));
const stage = document.querySelector('#stream-chat');
const template = document.querySelector('#bubble').innerHTML;
const showAvatar = stage.dataset.avatar !== 'hidden';
const avatar = showAvatar ? '<img src="/assets/skins/shared/sample-profile.webp" alt="">' : '';
// Same subscriber sample markup as the imported ChatStyle preview. The template owns its presentation.
const badge = '<img alt="" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 18 18%22%3E%3Crect width=%2218%22 height=%2218%22 rx=%223%22 fill=%22%239146ff%22/%3E%3Cpath d=%22m9 2 2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1Z%22 fill=%22white%22/%3E%3C/svg%3E">';
let last = -1;

function append(index, settled) {
  const [username, shortMessage] = messages[((index % messages.length) + messages.length) % messages.length];
  const slot = ((index % 5) + 5) % 5;
  const cycle = Math.floor(index / 5);
  const event = slot === 0 ? events[((cycle % events.length) + events.length) % events.length] : null;
  const message = event?.message ?? (slot === 2
    ? longMessages[((cycle % longMessages.length) + longMessages.length) % longMessages.length]
    : shortMessage);
  const sub = slot !== 3;
  const values = { username, message, avatar, badges: sub && !stage.hasAttribute('data-badges-hidden') ? badge : '', usercolor: '#9b59b6', pronouns: '', timestamp: '21:08' };
  const fragment = document.createElement('template');
  fragment.innerHTML = template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => values[key] ?? '');
  const bubble = fragment.content.firstElementChild;
  bubble.dataset.msgId = String(index);
  if (event) bubble.classList.add('cs-event', `cs-event-${event.type}`);
  bubble.classList.add('cs-platform-twitch', 'cs-pronouns-hidden');
  if (!bubble.className.includes('cs-direction-')) bubble.classList.add('cs-direction-ltr');
  if (!bubble.className.includes('cs-avatar-position-')) {
    bubble.classList.add(`cs-avatar-position-${showAvatar ? stage.dataset.avatar : 'left'}`, 'cs-username-position-above-message', 'cs-badges-position-before-name');
  }
  if (!showAvatar) {
    bubble.classList.add('cs-avatar-hidden');
    bubble.querySelectorAll('.cs-avatar').forEach(element => element.replaceChildren());
  } else {
    const avatarSlot = bubble.querySelector('.cs-avatar');
    if (avatarSlot && !avatarSlot.querySelector('img')) avatarSlot.insertAdjacentHTML('beforeend', avatar);
  }
  if (sub) {
    bubble.classList.add('cs-sub');
    if (values.badges) {
      for (const slot of bubble.querySelectorAll('.cs-badges')) {
        if (!slot.children.length) slot.insertAdjacentHTML('beforeend', values.badges);
      }
    }
  }
  if (settled) bubble.classList.add('stream-settled');
  stage.append(bubble);
  if (stage.children.length > 36) stage.firstElementChild.remove();
}

function sync(time) {
  const target = 2 + times.filter(start => start <= time).length;
  if (last < 0 || target < last || target > last + 4) {
    stage.replaceChildren();
    for (let index = target - 31; index <= target; index++) append(index, true);
  } else {
    for (let index = last + 1; index <= target; index++) append(index, false);
  }
  last = target;
}

sync(0);
if (previewMode === 'detail') {
  const started = performance.now();
  setInterval(() => sync(((performance.now() - started) / 1000) % 20), 250);
}
window.addEventListener('message', event => {
  if (event.source === window.parent && event.data?.type === 'stream-preview-time' && Number.isFinite(event.data.time)) sync(event.data.time);
});
