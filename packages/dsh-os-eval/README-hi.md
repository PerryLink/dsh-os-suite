# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> DSH एजेंटों के लिए रिग्रेशन मूल्यांकन गेट: केस परिभाषाएँ, बेसलाइन तुलना और CI निर्णय।
> रिपॉजिटरी वर्तमान संस्करण `0.2.8` (अभी प्रकाशित नहीं), npm नवीनतम `0.2.7` · Apache-2.0 · DeepSeek से असंबद्ध समुदाय परियोजना।

## क्यों

प्रॉम्प्ट या टूल बदलने पर होने वाले मूक रिग्रेशन को पकड़ने के लिए यह डिक्लेरेटिव केस, रिकॉर्डेड/लाइव सेशन ग्रेडिंग, p50 बेसलाइन तुलना और `PASS`/`WARN`/`FAIL` निर्णय देता है।

## इंस्टॉलेशन

npm प्रकाशित संस्करण (`0.2.7`) इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-os-eval
```

रिपॉजिटरी चेकआउट से स्थानीय इंस्टॉल (`0.2.8`, प्रकाशन लंबित):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

कॉन्फ़िग कुंजियाँ: `cases`, `baselines`।

## टूल

चार टूल पंजीकृत करता है: `eval_run`, `eval_watch`, `eval_gate`, `eval_report`।

## रिकॉर्डेड सेशन API (`dsh-os-eval/session`)

ऑफ़लाइन JSONL रिप्ले के लिए `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay`, `trajectoryOf` एक्सपोर्ट करता है।

## लाइव सेशन API (`dsh-os-eval/live`)

`attach`, `evaluateLive`, `readLiveSession`, `snapshotToJsonl` के माध्यम से `ctx.sessionQuery.readSession(sessionId)` का एकल सटीक रीड करता है।

## लाइव वॉचर API (`dsh-os-eval/watch`)

`createWatcher({ ctx, sessionId })` केवल स्पष्ट `attach()` के बाद मेमोरी में `session/event` सब्सक्राइब करता है।

## स्कोरिंग

`expect` में `contains`, `equals`, `maxSteps`, `maxTokens` सभी का पास होना अनिवार्य है; रनर त्रुटि `FAIL` मानी जाती है।

## अनुमतियाँ और डेटा

कोई मॉडल कॉल, नेटवर्क या शेल एक्सेस नहीं; रिपोर्ट केवल सारांश दिखाती है और डेटा मेमोरी में रहता है।

## सीमाएँ (0.2.8)

`.jsonl.zstd`, डायरेक्टरी स्कैन या असिंक्रोनस रनर समर्थित नहीं; प्रति केस केवल नवीनतम रन रहता है।

## नाम सत्यापन (2026-11-14)

प्रारंभिक कार्यान्वयन से पहले npm और GitHub नाम सत्यापन पूरा किया गया।

## विकास

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## लाइसेंस

Apache-2.0 ([LICENSE](./LICENSE) देखें)। स्वतंत्र समुदाय परियोजना; DeepSeek का आधिकारिक उत्पाद नहीं।

## DSH संगतता

DeepSeek Harness `0.4.0-rc.1` संगत (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`)।
