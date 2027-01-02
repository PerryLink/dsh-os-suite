# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> समुदाय परियोजना (DeepSeek से असंबद्ध)। Apache-2.0, कोई SLA नहीं।
> रिपॉजिटरी वर्तमान संस्करण `0.2.7` (अभी प्रकाशित नहीं), npm नवीनतम `0.2.6`।

DSH एजेंटों के लिए टोकन, जॉब और डिस्क बजट गवर्नेंस: एडमिशन निर्णय, वैकल्पिक प्री-एक्ज़ीक्यूट प्रवर्तन, स्वतः सेशन मीटरिंग और कॉन्टेक्स्ट-प्रेशर गेट।

## क्यों

यह प्रति-स्कोप बजट लेज़र और `ok`/`soft`/`hard` एडमिशन निर्णय प्रदान करता है; डिफ़ॉल्ट रूप से सलाहकारी है और केवल ऑप्ट-इन पर होस्ट हुक जोड़ता है।

## इंस्टॉलेशन

npm प्रकाशित संस्करण (`0.2.6`) इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-os-quota
```

रिपॉजिटरी चेकआउट से स्थानीय इंस्टॉल (`0.2.7`, प्रकाशन लंबित):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

कॉन्फ़िग कुंजियाँ: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`।

## टूल

सात टूल पंजीकृत करता है: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`।

## प्रवर्तन (ऑप्ट-इन)

`enforce: true` (और वैकल्पिक `scopeOf`) के साथ `tools/pre-execute` गेट सक्रिय होता है।

## स्वचालित सेशन मीटरिंग (ऑप्ट-इन)

`autoMeter: true` सेशन इवेंट से टोकन उपयोग को डी-डुप्लिकेट करके स्वतः दर्ज करता है।

## कॉन्टेक्स्ट-प्रेशर गेट (ऑप्ट-इन)

`pressureLimit` पार होने पर टूल कॉल रोकता है और `killJobs: true` पर चल रहे जॉब रोकने का अनुरोध करता है।

## अनुमतियाँ और डेटा

शुद्ध इन-मेमोरी लेज़र; कोई नेटवर्क, डिस्क लेखन या सीक्रेट नहीं।

## सीमाएँ (MVP)

डिफ़ॉल्ट रूप से सलाहकारी; सैंडबॉक्स या प्रमाणीकरण का विकल्प नहीं; रीस्टार्ट पर रीसेट होता है।

## नाम सत्यापन (2026-11-14)

प्रारंभिक प्रकाशन से पहले npm और GitHub नाम सत्यापन पूरा किया गया।

## विकास

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## लाइसेंस

Apache-2.0 ([LICENSE](./LICENSE) देखें)। स्वतंत्र समुदाय परियोजना; DeepSeek का आधिकारिक उत्पाद नहीं।

## DSH संगतता

DeepSeek Harness `0.4.0-rc.1` संगत (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`)।
