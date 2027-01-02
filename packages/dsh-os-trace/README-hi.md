# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **समुदाय परियोजना। DeepSeek से कोई संबद्धता, प्रायोजन या समर्थन नहीं।** Apache-2.0, कोई SLA या वारंटी नहीं।
> npm नवीनतम प्रकाशित संस्करण: `0.2.7` · रिपॉजिटरी वर्तमान संस्करण: `0.2.8` (अभी प्रकाशित नहीं)।

DSH एजेंट रन के लिए कारण-आधारित ऑडिट और छेड़छाड़-प्रमाण एविडेंस बंडल: `parentId` से कारण श्रृंखला बनाएं, SHA-256 हैश चेन में सील करें, और एक्सपोर्ट, रिडैक्ट, साइन व सत्यापित करें।

## क्यों

सपाट सेशन लॉग क्रॉस-टूल/सबएजेंट/जॉब कारण ग्राफ़ या छेड़छाड़-प्रमाण एक्सपोर्ट नहीं देते। `dsh-os-trace` ऑफ़लाइन OTLP/JSON और W3C `traceparent` इंटरऑप के साथ सत्यापन योग्य ऑडिट परत जोड़ता है।

## इंस्टॉलेशन

आवश्यकताएँ: Node.js `^24.22.3 || >=26.13.1`, DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`।

npm प्रकाशित संस्करण (`0.2.7`) इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-os-trace
```

रिपॉजिटरी चेकआउट से स्थानीय इंस्टॉल (`0.2.8`, प्रकाशन लंबित):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

कॉन्फ़िग कुंजियाँ: `ingest` (डिफ़ॉल्ट `true`), `dataFile`, `spans`, और `secret` (`TESTATUM_KEY` फ़ॉलबैक)।

## पाँच टूल

- `trace_query`: सत्र, प्रकार, स्थिति, agentPath या समय सीमा से span खोजें।
- `trace_why`: `parentId` के सहारे किसी span की कारण श्रृंखला दिखाएं।
- `trace_export`: वैकल्पिक `redact` और `sign: true` (HMAC-SHA256) के साथ v1 बंडल एक्सपोर्ट करें।
- `trace_verify`: हैश चेन और हस्ताक्षर सत्यापित करें व पहला टूटा span बताएं।
- `trace_live_status`: लाइव कलेक्टर स्थिति, संग्रहित व चल रहे span दिखाएं।

## OTLP/JSON और W3C `traceparent` इंटरऑप (ऑफ़लाइन)

`./otlp`, `./w3c` और `dsh-os-trace` CLI ऑफ़लाइन रूपांतरण देते हैं; OTLP/gRPC, protobuf या OTel Collector शामिल नहीं हैं।

## एविडेंस फ़ॉर्मेट

प्रत्येक पूर्ण span `sha256(prevHash + canonicalJson(spanWithoutHash))` से जुड़ता है; `sign: true` होने पर HMAC-SHA256 हस्ताक्षर जुड़ता है।

## अनुमतियाँ और डेटा

- केवल रीड-ओनली इवेंट सब्सक्रिप्शन (`ingest`) और स्टार्टअप पर वैकल्पिक `dataFile`/`spans` रीड।
- प्लगइन टूल फ़ाइल नहीं लिखते, नेटवर्क कॉल नहीं करते; CLI केवल `--out` देने पर लिखता है।
- `secret` / `TESTATUM_KEY` कभी लॉग या बंडल में नहीं जाता।

## सीमाएँ

- केवल ऑफ़लाइन OTLP/JSON व `traceparent` स्ट्रिंग इंटरऑप।
- चल रहे span समाप्त होने पर ही हैश चेन में जुड़ते हैं; सिंगल-प्रोसेस इन-मेमोरी स्टोर।
- साझा-कुंजी HMAC सार्वजनिक ट्रांसपेरेंसी लॉग नहीं है।

## नाम सत्यापन

प्रारंभिक प्रकाशन से पहले npm और GitHub नाम सत्यापन पूरा किया गया।

## विकास

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## लाइसेंस

Apache-2.0 ([LICENSE](./LICENSE) देखें)। स्वतंत्र समुदाय परियोजना; DeepSeek का आधिकारिक उत्पाद नहीं।

## DSH संगतता

DeepSeek Harness `0.4.0-rc.1` संगत (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`)।
