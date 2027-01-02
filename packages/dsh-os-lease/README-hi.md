# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **समुदाय परियोजना। DeepSeek से कोई संबद्धता, प्रायोजन या समर्थन नहीं।** Apache-2.0, कोई SLA या वारंटी नहीं।
> npm नवीनतम प्रकाशित संस्करण: `0.2.6` · रिपॉजिटरी वर्तमान संस्करण: `0.2.7` (अभी प्रकाशित नहीं)।

समानांतर DSH एजेंटों के लिए वर्कस्पेस पाथ लीज़, प्लगेबल लॉक और मल्टी-फ़ाइल ट्रांज़ैक्शन प्लान: डिफ़ॉल्ट रूप से dry-run, और `apply: true` व `root` के साथ एटॉमिक राइट व जर्नल रोलबैक।

## क्यों: worktree अलग करता है, समन्वय नहीं

`git worktree` बिल्ड आइसोलेशन देता है, साझा वर्कस्पेस में संपादन का समन्वय नहीं। लीज़ और टू-फ़ेज़ पैचसेट इस कमी को पूरा करते हैं।

## इंस्टॉलेशन

npm प्रकाशित संस्करण (`0.2.6`) इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-os-lease
```

रिपॉजिटरी चेकआउट से स्थानीय इंस्टॉल (`0.2.7`, प्रकाशन लंबित):

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

कॉन्फ़िग कुंजियाँ: `apply`, `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`।

## टूल

चार टूल पंजीकृत करता है और `./apply` व `./lock` एक्सपोर्ट करता है:

- `workspace_lease`: TTL के साथ पाथ-सेगमेंट लीज़ प्राप्त/नवीनीकृत/मुक्त करें।
- `workspace_apply`: मल्टी-फ़ाइल पैचसेट तैयार और कमिट करें (डिफ़ॉल्ट dry-run; `apply: true` + `root` पर एटॉमिक लेखन)।
- `workspace_rollback`: जर्नल से आइडम्पोटेंट रोलबैक।
- `workspace_status`: फ़ाइल सामग्री दिखाए बिना सक्रिय लीज़ और पैचसेट स्थिति देखें।

## अनुमतियाँ और डेटा

- डिफ़ॉल्ट मोड में कोई डिस्क I/O नहीं; सक्षम होने पर केवल `root` और `<root>/.dsh-os-lease/` में लेखन, और सिमलिंक अस्वीकृत।
- लीज़ मेमोरी में और जर्नल/लॉक डिस्क पर रहते हैं।

## सीमाएँ

- डिफ़ॉल्ट केवल प्लान; क्रॉस-होस्ट लॉक के लिए [`docs/cross-host-locks.md`](docs/cross-host-locks.md) देखें।
- प्रति-फ़ाइल एटॉमिक, मल्टी-फ़ाइल क्रैश-एटॉमिक नहीं; रोलबैक के बाद जर्नल मैन्युअल रूप से हटाएँ।

## नाम सत्यापन

2026-11-14 को npm और GitHub नाम सत्यापन पूरा किया गया।

## परीक्षण

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## लाइसेंस

[Apache-2.0](./LICENSE)। स्वतंत्र समुदाय परियोजना; DeepSeek का आधिकारिक उत्पाद नहीं।

## DSH संगतता

DeepSeek Harness `0.4.0-rc.1` संगत (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`)।
