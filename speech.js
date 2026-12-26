const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const errors = {
  'not-allowed': '麦克风或语音识别权限未开启。请检查浏览器和系统设置。',
  'service-not-allowed': '浏览器未允许使用语音识别服务。请检查系统设置。',
  'audio-capture': '没有可用的麦克风。请检查设备后重试。',
  network: '连接语音识别服务失败。请检查网络后重试。',
  'language-not-supported': '此设备的语音识别不支持美式英语。',
};

export const speechSupported = Boolean(Recognition && window.isSecureContext);

export function recognizedWord(transcript) {
  const word = transcript.trim().toLowerCase().replace(/^\p{P}+|\p{P}+$/gu, '').trim();
  return /^[a-z]+$/.test(word) ? word : null;
}

export function listen({ vocabulary, heard, status, failed }) {
  let active = true;
  let current;
  let restart;
  let emptyEnds = 0;
  let usePhrases = typeof window.SpeechRecognitionPhrase === 'function';

  function stop() {
    active = false;
    clearTimeout(restart);
    current?.abort();
  }

  function open() {
    if (!active) return;
    const recognition = new Recognition();
    current = recognition;
    // Some browsers end recognition after one word. Reopen it for the same round.
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;
    if (usePhrases && 'phrases' in recognition) {
      try {
        recognition.phrases = vocabulary().map(word => new window.SpeechRecognitionPhrase(word, 2));
      } catch {
        usePhrases = false;
      }
    }

    let receivedEvent = false;
    const valid = () => active && current === recognition;

    recognition.onstart = () => {
      if (valid()) status('listening');
    };
    recognition.onspeechend = () => {
      if (valid()) status('processing');
    };
    recognition.onresult = event => {
      if (!valid()) return;
      const result = event.results[event.resultIndex];
      if (!result?.isFinal || receivedEvent) return;
      receivedEvent = true;
      heard(result[0].transcript);
    };
    recognition.onnomatch = () => {
      if (!valid()) return;
      receivedEvent = true;
      status('retry');
    };
    recognition.onerror = event => {
      if (!valid()) return;
      if (event.error === 'no-speech') {
        receivedEvent = true;
        status('retry');
        return;
      }
      if (event.error === 'phrases-not-supported' && usePhrases) {
        usePhrases = false;
        receivedEvent = true;
        return;
      }
      stop();
      failed(errors[event.error] || '语音识别暂停了，请继续听后再试。');
    };
    recognition.onend = () => {
      if (!valid()) return;
      current = undefined;
      emptyEnds = receivedEvent ? 0 : emptyEnds + 1;
      if (emptyEnds >= 3) {
        stop();
        failed('语音服务没有持续启动，请点「继续听」重试。');
        return;
      }
      status('reconnecting');
      restart = setTimeout(open, 240);
    };

    try {
      recognition.start();
    } catch {
      active = false;
      failed('麦克风暂时没有启动，请点「继续听」重试。');
    }
  }

  // Expose the stop handle before the service can report synchronous errors.
  return { start: open, stop };
}
