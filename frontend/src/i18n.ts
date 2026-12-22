import {useBusiness} from './store'
import type {Language} from './types'
// Offline dictionaries. Only interface labels are translated; user data remains unchanged.
const entries = `
Overview|अवलोकन|आढावा
Home|होम|मुख्यपृष्ठ
Workspace|कार्यस्थल|कार्यक्षेत्र
WORKSPACE|कार्यस्थल|कार्यक्षेत्र
DAILY BUSINESS|दैनिक व्यापार|दैनंदिन व्यवसाय
GROW YOUR BUSINESS|व्यापार बढ़ाएँ|व्यवसाय वाढवा
PREFERENCES|प्राथमिकताएँ|प्राधान्ये
BUSINESS TOOLS|व्यापार उपकरण|व्यवसाय साधने
Sales & billing|बिक्री और बिलिंग|विक्री आणि बिलिंग
Purchases|खरीद|खरेदी
Udhari & payments|उधारी और भुगतान|उधारी आणि देयके
Udhari|उधारी|उधारी
Suppliers|आपूर्तिकर्ता|पुरवठादार
Supplier|आपूर्तिकर्ता|पुरवठादार
GST records|जीएसटी रिकॉर्ड|जीएसटी नोंदी
Business Action Centre|व्यापार कार्य केंद्र|व्यवसाय कृती केंद्र
Monthly Impact Report|मासिक लाभ रिपोर्ट|मासिक लाभ अहवाल
Customer retention tracking|ग्राहक बनाए रखने की जानकारी|ग्राहक टिकवण्याचा मागोवा
Retention|ग्राहक संबंध|ग्राहक संबंध
Sales forecasting|बिक्री का अनुमान|विक्रीचा अंदाज
Forecast|अनुमान|अंदाज
My business card|मेरा बिज़नेस कार्ड|माझे व्यवसाय कार्ड
Bill scanner|बिल स्कैनर|बिल स्कॅनर
Referral & Founder Club|रेफरल और संस्थापक क्लब|रेफरल आणि संस्थापक क्लब
Enquiries|पूछताछ|चौकशी
DemandRadar|माँग विश्लेषण|मागणी विश्लेषण
Follow-ups|फ़ॉलो-अप|पाठपुरावा
Follow-up|फ़ॉलो-अप|पाठपुरावा
Customers|ग्राहक|ग्राहक
Customer|ग्राहक|ग्राहक
Quotations|कोटेशन|दरपत्रके
QuotePilot|कोटेशन प्रबंधक|दरपत्रक व्यवस्थापक
StockRescue|स्टॉक विश्लेषण|साठा विश्लेषण
Inventory|स्टॉक|साठा
Stock intelligence|स्टॉक की जानकारी|साठ्याची माहिती
BusinessDNA|व्यापार ज्ञान|व्यवसाय ज्ञान
Business knowledge|व्यापार ज्ञान|व्यवसाय ज्ञान
Reports & Score|रिपोर्ट और स्कोर|अहवाल आणि गुणांकन
Reports & business score|रिपोर्ट और व्यापार स्कोर|अहवाल आणि व्यवसाय गुणांकन
Reports|रिपोर्ट|अहवाल
Plans & pricing|प्लान और कीमत|योजना आणि किंमत
Settings|सेटिंग्स|सेटिंग्ज
Help & support|सहायता|मदत
Getting started|शुरुआत करें|सुरुवात करा
Admin preview|एडमिन डेमो|प्रशासक डेमो
More|और|अधिक
Language|भाषा|भाषा
Theme|थीम|थीम
Light|हल्की|फिकट
Dark|गहरी|गडद
System|डिवाइस के अनुसार|डिव्हाइसनुसार
English|English|English
Hindi|हिन्दी|हिन्दी
Marathi|मराठी|मराठी
Online|ऑनलाइन|ऑनलाइन
Offline|ऑफ़लाइन|ऑफलाइन
Search anything|कुछ खोजें|काहीही शोधा
Notifications|सूचनाएँ|सूचना
Business owner|व्यापार मालिक|व्यवसाय मालक
Get the app|ऐप प्राप्त करें|अ‍ॅप मिळवा
App installed|ऐप इंस्टॉल है|अ‍ॅप स्थापित आहे
Install app|ऐप इंस्टॉल करें|अ‍ॅप स्थापित करा
Public website|वेबसाइट|वेबसाइट
Demo workspace|डेमो कार्यस्थल|डेमो कार्यक्षेत्र
Manage local data|स्थानीय डेटा प्रबंधित करें|स्थानिक डेटा व्यवस्थापित करा
Good to see you|नमस्ते|नमस्कार
YOUR BUSINESS AT A GLANCE|आपके व्यापार की झलक|तुमच्या व्यवसायाचा आढावा
Quick actions|त्वरित कार्य|जलद कृती
Today's sales|आज की बिक्री|आजची विक्री
Pending udhari|बकाया उधारी|बाकी उधारी
Stock value|स्टॉक मूल्य|साठ्याचे मूल्य
Low stock|कम स्टॉक|कमी साठा
Before GST|जीएसटी से पहले|जीएसटीपूर्वी
Outstanding customer balances|ग्राहकों की बकाया राशि|ग्राहकांची बाकी रक्कम
Recorded purchase cost|दर्ज खरीद लागत|नोंदवलेली खरेदी किंमत
At / below reorder point|न्यूनतम स्टॉक या उससे कम|किमान साठा किंवा त्यापेक्षा कमी
New bill|नया बिल|नवीन बिल
Add purchase|खरीद जोड़ें|खरेदी जोडा
Mitra Smart Insights|मित्र व्यापार सुझाव|मित्र व्यवसाय सूचना
Monthly sales|मासिक बिक्री|मासिक विक्री
Open actions|बाकी कार्य|बाकी कृती
See my actions|मेरे कार्य देखें|माझ्या कृती पहा
Rule-based, using your recorded data.|दर्ज डेटा पर आधारित नियम।|नोंदवलेल्या माहितीवर आधारित नियम.
Review your prioritized actions to reduce missed sales and payment delays.|बिक्री और भुगतान बेहतर करने के लिए प्राथमिक कार्य देखें।|विक्री व देयके सुधारण्यासाठी प्राधान्य कृती पहा.
Keep recording transactions to discover useful opportunities.|अवसर खोजने के लिए लेनदेन दर्ज करते रहें।|संधी शोधण्यासाठी व्यवहार नोंदवत राहा.
Do the important things first.|पहले महत्वपूर्ण कार्य करें।|महत्त्वाची कामे आधी करा.
View all|सभी देखें|सर्व पहा
Needs attention|ध्यान आवश्यक|लक्ष आवश्यक
Reminders|अनुस्मारक|स्मरणपत्रे
Growth opportunities|विकास के अवसर|वाढीच्या संधी
Today's action list|आज की कार्य सूची|आजची कृती यादी
Payment recovery|बकाया वसूली|बाकी वसुली
Supplier payment|आपूर्तिकर्ता भुगतान|पुरवठादार देयक
Enquiry follow-up|पूछताछ फ़ॉलो-अप|चौकशी पाठपुरावा
Quotation follow-up|कोटेशन फ़ॉलो-अप|दरपत्रक पाठपुरावा
Reconnect with customer|ग्राहक से पुनः संपर्क|ग्राहकाशी पुन्हा संपर्क
Purchase reminder|खरीद अनुस्मारक|खरेदी स्मरणपत्र
Slow-moving stock|धीमी बिक्री वाला स्टॉक|कमी विक्रीचा साठा
Expiry alert|समाप्ति चेतावनी|मुदत संपण्याची सूचना
You're all caught up|सभी कार्य पूरे|सर्व कामे पूर्ण
No actions need attention right now.|अभी कोई आवश्यक कार्य नहीं।|सध्या आवश्यक कृती नाही.
Export CSV|CSV डाउनलोड|CSV डाउनलोड
Export report|रिपोर्ट डाउनलोड|अहवाल डाउनलोड
Search transactions|लेनदेन खोजें|व्यवहार शोधा
Month|महीना|महिना
All dates|सभी तारीखें|सर्व तारखा
Net sales|शुद्ध बिक्री|निव्वळ विक्री
Net purchases|शुद्ध खरीद|निव्वळ खरेदी
Estimated gross profit|अनुमानित सकल लाभ|अंदाजित स्थूल नफा
Recorded purchase tax|दर्ज खरीद कर|नोंदवलेला खरेदी कर
Outstanding customer dues|ग्राहक बकाया|ग्राहक बाकी
Outstanding supplier dues|आपूर्तिकर्ता बकाया|पुरवठादार बाकी
All recorded balances|सभी दर्ज बकाया|सर्व नोंदवलेल्या बाकी रकमा
Sales register|बिक्री रजिस्टर|विक्री नोंदवही
Purchase register|खरीद रजिस्टर|खरेदी नोंदवही
Reference|संदर्भ|संदर्भ
Date|तारीख|तारीख
Customer / supplier|ग्राहक / आपूर्तिकर्ता|ग्राहक / पुरवठादार
Net amount|शुद्ध राशि|निव्वळ रक्कम
Total|कुल|एकूण
Paid|भुगतान|भरलेले
Actions|कार्य|कृती
items|उत्पाद|वस्तू
Items|उत्पाद|वस्तू
View bill|बिल देखें|बिल पहा
Bill preview|बिल का पूर्वावलोकन|बिल पूर्वावलोकन
No transactions yet|अभी लेनदेन नहीं|अद्याप व्यवहार नाहीत
Walk-in / select customer|नकद / ग्राहक चुनें|थेट / ग्राहक निवडा
Select supplier|आपूर्तिकर्ता चुनें|पुरवठादार निवडा
Select party|खाता चुनें|खाते निवडा
Linked enquiry (optional)|संबंधित पूछताछ (वैकल्पिक)|संबंधित चौकशी (ऐच्छिक)
None|कोई नहीं|नाही
Product|उत्पाद|उत्पादन
Choose product|उत्पाद चुनें|उत्पादन निवडा
Qty|मात्रा|प्रमाण
Quantity|मात्रा|प्रमाण
Unit price|इकाई मूल्य|प्रति नग किंमत
Unit cost (₹)|इकाई लागत (₹)|प्रति नग खर्च (₹)
Add item|उत्पाद जोड़ें|वस्तू जोडा
Remove item|हटाएँ|काढा
Add products in inventory first.|पहले स्टॉक में उत्पाद जोड़ें।|आधी साठ्यात वस्तू जोडा.
Discount (%)|छूट (%)|सवलत (%)
Discount|छूट|सवलत
GST mode|जीएसटी प्रकार|जीएसटी प्रकार
GST rate (%)|जीएसटी दर (%)|जीएसटी दर (%)
Party GSTIN (optional)|ग्राहक जीएसटीआईएन (वैकल्पिक)|खाते जीएसटीआयएन (ऐच्छिक)
Intra-state|राज्य के भीतर|राज्यांतर्गत
Inter-state|अंतरराज्यीय|आंतरराज्यीय
Payment mode|भुगतान विधि|देयक पद्धत
Cash|नकद|रोख
Bank|बैंक|बँक
Credit|उधार|उधार
Partial payment / credit|आंशिक भुगतान / उधारी|अंशतः भरणा / उधारी
Amount paid now|अभी भुगतान की राशि|आता भरलेली रक्कम
Due date|भुगतान तारीख|देय तारीख
Notes|नोट्स|नोंदी
Outstanding|बकाया|बाकी
Initial outstanding|प्रारंभिक बकाया|प्रारंभिक बाकी
Save bill|बिल सहेजें|बिल जतन करा
Save purchase|खरीद सहेजें|खरेदी जतन करा
Print / Save PDF|प्रिंट / PDF सहेजें|प्रिंट / PDF जतन करा
Amount|राशि|रक्कम
Subtotal|उप कुल|उपएकूण
DEMO BILL|डेमो बिल|डेमो बिल
PURCHASE RECORD|खरीद रिकॉर्ड|खरेदी नोंद
Add opening balance|प्रारंभिक बकाया जोड़ें|प्रारंभिक बाकी जोडा
Supplier payable|आपूर्तिकर्ता को देय|पुरवठादाराला देय
Overdue balances|समय से बकाया|मुदत पार बाकी
Payment ledger|भुगतान खाता|देयक खाते
Receivable|प्राप्त करना है|येणे
Payable|देना है|देणे
Open|खुला|बाकी
Settled|चुकाया|पूर्ण
All|सभी|सर्व
Original amount|मूल राशि|मूळ रक्कम
Record payment|भुगतान दर्ज करें|देयक नोंदवा
History|इतिहास|इतिहास
Manual|मैनुअल|स्वहस्ते
Sale|बिक्री|विक्री
Sales|बिक्री|विक्री
Purchase|खरीद|खरेदी
Payment history|भुगतान इतिहास|देयक इतिहास
No payments yet|अभी भुगतान नहीं|अद्याप भरणा नाही
Add supplier|आपूर्तिकर्ता जोड़ें|पुरवठादार जोडा
Supplier directory|आपूर्तिकर्ता सूची|पुरवठादार यादी
Search suppliers|आपूर्तिकर्ता खोजें|पुरवठादार शोधा
Contact|संपर्क|संपर्क
Next order|अगला ऑर्डर|पुढील ऑर्डर
Edit|संपादित करें|संपादित करा
Delete|हटाएँ|हटवा
Delete record?|रिकॉर्ड हटाएँ?|नोंद हटवायची?
Supplier rate comparison|आपूर्तिकर्ता दर तुलना|पुरवठादार दर तुलना
Supplier details|आपूर्तिकर्ता विवरण|पुरवठादार तपशील
Name|नाम|नाव
Phone|फ़ोन|फोन
Email|ईमेल|ईमेल
Contact consent recorded|संपर्क की सहमति दर्ज है|संपर्काची संमती नोंदवली
Recorded output GST|दर्ज बिक्री जीएसटी|नोंदवलेला विक्री जीएसटी
Recorded purchase GST|दर्ज खरीद जीएसटी|नोंदवलेला खरेदी जीएसटी
Records in period|अवधि के रिकॉर्ड|कालावधीतील नोंदी
Tax summary|कर सारांश|कर सारांश
Tax|कर|कर
Record verified benefit|सत्यापित लाभ दर्ज करें|पडताळलेला लाभ नोंदवा
Verified benefits entered|दर्ज सत्यापित लाभ|नोंदवलेले पडताळलेले लाभ
Subscription cost assumed|माना गया सदस्यता खर्च|गृहीत सदस्यता खर्च
Net recorded benefit|शुद्ध दर्ज लाभ|निव्वळ नोंदवलेला लाभ
Missed sales potential|छूटी बिक्री की संभावना|चुकलेल्या विक्रीची शक्यता
Not included in verified benefit|सत्यापित लाभ में शामिल नहीं|पडताळलेल्या लाभात समाविष्ट नाही
Benefit breakdown|लाभ का विवरण|लाभाचे विश्लेषण
Recovered enquiry profit|पूछताछ से वास्तविक लाभ|चौकशीतून प्रत्यक्ष नफा
Supplier savings|आपूर्तिकर्ता से बचत|पुरवठादाराकडून बचत
Repeat customer profit|दोबारा आए ग्राहक से लाभ|पुन्हा आलेल्या ग्राहकाकडून नफा
Avoided stock loss|बचा हुआ स्टॉक नुकसान|टाळलेले साठा नुकसान
Other verified benefit|अन्य सत्यापित लाभ|इतर पडताळलेला लाभ
Subscription value|सदस्यता का मूल्य|सदस्यतेचे मूल्य
Monthly subscription (₹)|मासिक सदस्यता (₹)|मासिक सदस्यता (₹)
Recorded benefit / fee|दर्ज लाभ / शुल्क|नोंदवलेला लाभ / शुल्क
Based on entered evidence, not guaranteed returns.|दर्ज प्रमाण पर आधारित, लाभ की गारंटी नहीं।|नोंदवलेल्या पुराव्यावर आधारित, परताव्याची हमी नाही.
Verified benefit log|सत्यापित लाभ रिकॉर्ड|पडताळलेला लाभ नोंदवही
Evidence / reference|प्रमाण / संदर्भ|पुरावा / संदर्भ
Category|श्रेणी|श्रेणी
No verified benefit entries|अभी सत्यापित लाभ नहीं|अद्याप पडताळलेला लाभ नाही
Customer retention tracking|ग्राहक बनाए रखने की जानकारी|ग्राहक टिकवण्याचा मागोवा
Active customers|सक्रिय ग्राहक|सक्रिय ग्राहक
At risk 30+ days|30+ दिन से नहीं आए|30+ दिवस आले नाहीत
Inactive 90+ days|90+ दिन से निष्क्रिय|90+ दिवस निष्क्रिय
Recorded repeat buyers|दोबारा खरीदने वाले|पुन्हा खरेदी करणारे
At least two recorded sales|कम से कम दो दर्ज बिक्री|किमान दोन नोंदवलेल्या विक्री
Customer activity|ग्राहक गतिविधि|ग्राहक क्रियाकलाप
Status|स्थिति|स्थिती
Last purchase|आखिरी खरीद|शेवटची खरेदी
Recorded sales|दर्ज बिक्री|नोंदवलेली विक्री
Last contacted|आखिरी संपर्क|शेवटचा संपर्क
Active|सक्रिय|सक्रिय
Mark contacted|संपर्क दर्ज करें|संपर्क नोंदवा
Record a completed follow-up?|पूरा हुआ फ़ॉलो-अप दर्ज करें?|पूर्ण झालेला पाठपुरावा नोंदवायचा?
No consent / valid phone|सहमति / वैध नंबर नहीं|संमती / वैध नंबर नाही
Recorded sales (28 days)|दर्ज बिक्री (28 दिन)|नोंदवलेली विक्री (28 दिवस)
Next 7 days estimate|अगले 7 दिन का अनुमान|पुढील 7 दिवसांचा अंदाज
Next 30 days estimate|अगले 30 दिन का अनुमान|पुढील 30 दिवसांचा अंदाज
Weekly sales history|साप्ताहिक बिक्री इतिहास|साप्ताहिक विक्री इतिहास
Edit profile|प्रोफ़ाइल संपादित करें|प्रोफाइल संपादित करा
Brand|ब्रांड|ब्रँड
Mono|एकरंग|एकरंगी
Glow|चमक|चमक
Download PNG|PNG डाउनलोड|PNG डाउनलोड
Save contact|संपर्क सहेजें|संपर्क जतन करा
Share|साझा करें|शेअर करा
Card details copied.|कार्ड विवरण कॉपी हुआ।|कार्ड तपशील कॉपी झाले.
Powered by DukaanMitra AI|DukaanMitra AI द्वारा|DukaanMitra AI द्वारे
Choose bill photo|बिल की फ़ोटो चुनें|बिलाचा फोटो निवडा
Select an image|छवि चुनें|प्रतिमा निवडा
JPG, PNG or WebP · up to 10 MB|JPG, PNG या WebP · 10 MB तक|JPG, PNG किंवा WebP · 10 MB पर्यंत
Preparing OCR engine|स्कैनर तैयार हो रहा है|स्कॅनर तयार होत आहे
Scan bill|बिल स्कैन करें|बिल स्कॅन करा
Scanning…|स्कैन हो रहा है…|स्कॅन होत आहे…
Review extracted text|निकाले गए टेक्स्ट की जाँच|काढलेल्या मजकुराची तपासणी
Extracted text|निकाला गया टेक्स्ट|काढलेला मजकूर
Scanned text appears here|स्कैन किया टेक्स्ट यहाँ दिखेगा|स्कॅन केलेला मजकूर येथे दिसेल
I have verified the text against the original bill.|मैंने मूल बिल से टेक्स्ट की जाँच की है।|मी मूळ बिलाशी मजकूर तपासला आहे.
Download text|टेक्स्ट डाउनलोड|मजकूर डाउनलोड
Enter purchase manually|खरीद स्वयं दर्ज करें|खरेदी स्वतः नोंदवा
Add referral|रेफरल जोड़ें|रेफरल जोडा
Referrals recorded|दर्ज रेफरल|नोंदवलेले रेफरल
Paid (demo)|भुगतान (डेमो)|भरणा (डेमो)
Real credits issued|वास्तविक क्रेडिट जारी|प्रत्यक्ष क्रेडिट जारी
Invite a business|व्यापार को आमंत्रित करें|व्यवसायाला आमंत्रित करा
Copy referral link|रेफरल लिंक कॉपी करें|रेफरल लिंक कॉपी करा
Referral link copied.|रेफरल लिंक कॉपी हुई।|रेफरल लिंक कॉपी झाली.
Founder Growth|फाउंडर ग्रोथ|फाउंडर ग्रोथ
Proposed founder offer|प्रस्तावित संस्थापक ऑफ़र|प्रस्तावित संस्थापक ऑफर
Limited first 50 businesses · 12-month price protection · 7-day sample-data demo.|पहले 50 व्यापार · 12 माह तय दर · 7 दिन नमूना डेमो।|पहिले 50 व्यवसाय · 12 महिने निश्चित किंमत · 7 दिवस नमुना डेमो.
month|माह|महिना
View plans|प्लान देखें|योजना पहा
Referral records|रेफरल रिकॉर्ड|रेफरल नोंदी
Referral details|रेफरल विवरण|रेफरल तपशील
Business|व्यापार|व्यवसाय
Referred|रेफर किया|रेफर केले
Interested|रुचि रखते हैं|स्वारस्य आहे
Save changes|बदलाव सहेजें|बदल जतन करा
Cancel|रद्द करें|रद्द करा
Close|बंद करें|बंद करा
Confirm|पुष्टि करें|खात्री करा
Nothing here yet|अभी कोई रिकॉर्ड नहीं|अद्याप नोंदी नाहीत
Add a record to get started.|शुरू करने के लिए रिकॉर्ड जोड़ें।|सुरुवातीस नोंद जोडा.
Save profile|प्रोफ़ाइल सहेजें|प्रोफाइल जतन करा
Business profile|व्यापार प्रोफ़ाइल|व्यवसाय प्रोफाइल
Owner name|मालिक का नाम|मालकाचे नाव
Business name|व्यापार नाम|व्यवसायाचे नाव
Industry|व्यापार श्रेणी|व्यवसाय श्रेणी
City|शहर|शहर
Business phone|व्यापार फ़ोन|व्यवसाय फोन
Business email|व्यापार ईमेल|व्यवसाय ईमेल
Data & privacy|डेटा और गोपनीयता|डेटा आणि गोपनीयता
Export local data|स्थानीय डेटा डाउनलोड|स्थानिक डेटा डाउनलोड
Restore demo sample data|डेमो डेटा पुनर्स्थापित करें|डेमो डेटा पूर्ववत करा
Clear business records|व्यापार रिकॉर्ड साफ़ करें|व्यवसाय नोंदी साफ करा
Profile saved locally.|प्रोफ़ाइल स्थानीय रूप से सहेजी गई।|प्रोफाइल स्थानिकरित्या जतन झाली.
Add customer|ग्राहक जोड़ें|ग्राहक जोडा
Customer records|ग्राहक रिकॉर्ड|ग्राहक नोंदी
Recorded lifetime spend|दर्ज कुल खर्च|नोंदवलेला एकूण खर्च
Customer directory|ग्राहक सूची|ग्राहक यादी
Search customers|ग्राहक खोजें|ग्राहक शोधा
New|नया|नवीन
Regular|नियमित|नियमित
Inactive|निष्क्रिय|निष्क्रिय
Lifetime spend|कुल खरीद|एकूण खरेदी
Contact consent|संपर्क सहमति|संपर्क संमती
Granted|स्वीकृत|मान्य
Not recorded|दर्ज नहीं|नोंद नाही
Edit customer|ग्राहक संपादित करें|ग्राहक संपादित करा
Phone (optional)|फ़ोन (वैकल्पिक)|फोन (ऐच्छिक)
Lifetime spend (₹)|कुल खरीद (₹)|एकूण खरेदी (₹)
Save customer|ग्राहक सहेजें|ग्राहक जतन करा
Add product|उत्पाद जोड़ें|उत्पादन जोडा
Import CSV|CSV आयात|CSV आयात
Recorded stock value|दर्ज स्टॉक मूल्य|नोंदवलेले साठा मूल्य
Aged stock value (90+ days)|पुराना स्टॉक मूल्य (90+ दिन)|जुना साठा मूल्य (90+ दिवस)
Product stock health|स्टॉक की स्थिति|साठ्याची स्थिती
Search products|उत्पाद खोजें|उत्पादन शोधा
Healthy|स्वस्थ|योग्य
Aged stock|पुराना स्टॉक|जुना साठा
Days since sale|बिक्री के बाद दिन|विक्रीनंतरचे दिवस
Health|स्थिति|स्थिती
Product stock|उत्पाद स्टॉक|उत्पादन साठा
Product name|उत्पाद नाम|उत्पादन नाव
Last sold|अंतिम बिक्री|शेवटची विक्री
Reorder level|न्यूनतम स्टॉक|किमान साठा
Expiry date (optional)|समाप्ति तारीख (वैकल्पिक)|मुदत तारीख (ऐच्छिक)
New quotation|नया कोटेशन|नवीन दरपत्रक
Total quotation value|कुल कोटेशन मूल्य|एकूण दरपत्रक मूल्य
Accepted value|स्वीकृत राशि|स्वीकृत रक्कम
Sent and awaiting reply|भेजा, जवाब बाकी|पाठवले, उत्तर बाकी
All quotations|सभी कोटेशन|सर्व दरपत्रके
Search quotation|कोटेशन खोजें|दरपत्रक शोधा
Draft|मसौदा|मसुदा
Sent|भेजा|पाठवले
Accepted|स्वीकृत|स्वीकृत
Declined|अस्वीकृत|नाकारले
Quotation|कोटेशन|दरपत्रक
Valid until|वैधता|वैधता
Quotation preview|कोटेशन पूर्वावलोकन|दरपत्रक पूर्वावलोकन
Quotation details|कोटेशन विवरण|दरपत्रक तपशील
Customer name|ग्राहक नाम|ग्राहक नाव
Total estimate|कुल अनुमान|एकूण अंदाज
Additional terms|अतिरिक्त शर्तें|अतिरिक्त अटी
Save quotation|कोटेशन सहेजें|दरपत्रक जतन करा
New note|नई नोट|नवीन नोंद
Search your knowledge|ज्ञान खोजें|ज्ञान शोधा
Title|शीर्षक|शीर्षक
Your experience / instructions|अनुभव / निर्देश|अनुभव / सूचना
Business knowledge note|व्यापार ज्ञान नोट|व्यवसाय ज्ञान नोंद
No matching notes|कोई नोट नहीं मिली|जुळणारी नोंद नाही
Add enquiry|पूछताछ जोड़ें|चौकशी जोडा
Edit enquiry|पूछताछ संपादित करें|चौकशी संपादित करा
Search enquiries|पूछताछ खोजें|चौकशी शोधा
Won|सफल|यशस्वी
Lost|छूटी|चुकली
Out of stock|स्टॉक नहीं|साठा नाही
Size unavailable|आकार उपलब्ध नहीं|आकार उपलब्ध नाही
Price objection|कीमत पर आपत्ति|किंमतीवर आक्षेप
Comparing options|विकल्प तुलना|पर्याय तुलना
Other|अन्य|इतर
Reason|कारण|कारण
Value|मूल्य|मूल्य
Estimated value|अनुमानित मूल्य|अंदाजित मूल्य
Save enquiry|पूछताछ सहेजें|चौकशी जतन करा
Customer / product|ग्राहक / उत्पाद|ग्राहक / उत्पादन
Converted sales|बदल गई बिक्री|रूपांतरित विक्री
Missed sales potential|छूटी बिक्री की संभावना|चुकलेल्या विक्रीची शक्यता
Open enquiries|खुली पूछताछ|प्रलंबित चौकशी
Conversion rate|रूपांतरण दर|रूपांतरण दर
Sales opportunities|बिक्री अवसर|विक्री संधी
Recent enquiries|हाल की पूछताछ|अलीकडील चौकशी
Follow-up queue|फ़ॉलो-अप सूची|पाठपुरावा यादी
Last 7 days|पिछले 7 दिन|मागील 7 दिवस
Last 30 days|पिछले 30 दिन|मागील 30 दिवस
Last 90 days|पिछले 90 दिन|मागील 90 दिवस
Today's|आज का|आजचे
Today|आज|आज
Overdue|समय से बकाया|मुदत पार
Choose your growth plan|अपना प्लान चुनें|तुमची योजना निवडा
Demo|डेमो|डेमो
Starter|स्टार्टर|स्टार्टर
Growth|ग्रोथ|ग्रोथ
Pro|प्रो|प्रो
Free demo|मुफ्त डेमो|मोफत डेमो
Monthly|मासिक|मासिक
Quarterly|त्रैमासिक|तिमाही
Half-yearly|अर्धवार्षिक|सहामाही
Yearly|वार्षिक|वार्षिक
Current demo plan|वर्तमान डेमो प्लान|सध्याची डेमो योजना
Select demo plan|डेमो प्लान चुनें|डेमो योजना निवडा
Confirm demo plan|डेमो प्लान पुष्टि|डेमो योजना निश्चित करा
Coming later|जल्द आ रहा है|लवकरच येत आहे
Try the demo|डेमो आज़माएँ|डेमो वापरा
Smart billing and sales|स्मार्ट बिलिंग और बिक्री|स्मार्ट बिलिंग व विक्री
Purchase and supplier management|खरीद और आपूर्तिकर्ता प्रबंधन|खरेदी व पुरवठादार व्यवस्थापन
Udhari and payment tracking|उधारी और भुगतान रिकॉर्ड|उधारी व देयक मागोवा
Basic inventory and GST records|बेसिक स्टॉक और जीएसटी रिकॉर्ड|मूलभूत साठा व जीएसटी नोंदी
Digital business card|डिजिटल व्यापार कार्ड|डिजिटल व्यवसाय कार्ड
Manual WhatsApp sharing|मैनुअल WhatsApp शेयरिंग|स्वहस्ते WhatsApp शेअरिंग
Basic reports|बेसिक रिपोर्ट|मूलभूत अहवाल
Everything in Starter|स्टार्टर के सभी फीचर|स्टार्टरची सर्व वैशिष्ट्ये
Everything in Growth|ग्रोथ के सभी फीचर|ग्रोथची सर्व वैशिष्ट्ये
Business Action Centre & Impact Report|कार्य केंद्र और लाभ रिपोर्ट|कृती केंद्र व लाभ अहवाल
DemandRadar & QuotePilot|माँग और कोटेशन प्रबंधन|मागणी व दरपत्रक व्यवस्थापन
StockRescue & BusinessDNA|स्टॉक और व्यापार ज्ञान|साठा व व्यवसाय ज्ञान
Retention and statistical forecasting|ग्राहक संबंध और अनुमान|ग्राहक संबंध व सांख्यिक अंदाज
Local bill scanner beta|स्थानीय बिल स्कैनर बीटा|स्थानिक बिल स्कॅनर बीटा
Advanced reports and business score|उन्नत रिपोर्ट और व्यापार स्कोर|प्रगत अहवाल व व्यवसाय गुणांकन
Multi-branch management|कई शाखाओं का प्रबंधन|अनेक शाखांचे व्यवस्थापन
Staff permissions|कर्मचारी अनुमतियाँ|कर्मचारी परवानग्या
Priority support|प्राथमिक सहायता|प्राधान्य मदत
12-month price protection|12 महीने निश्चित कीमत|12 महिने निश्चित किंमत
Initial setup assistance|शुरुआती सेटअप सहायता|प्रारंभिक सेटअप मदत
Samples only; no real account|केवल नमूना, वास्तविक खाता नहीं|केवळ नमुना, प्रत्यक्ष खाते नाही
7-day sample-data demo|7 दिन नमूना डेमो|7 दिवस नमुना डेमो
Explore all local modules|सभी स्थानीय फीचर देखें|सर्व स्थानिक फीचर पहा
No payment collected|कोई भुगतान नहीं|देयक घेतले नाही
Demo only. No payment, no cloud sync.|केवल डेमो। भुगतान या क्लाउड सिंक नहीं।|केवळ डेमो. देयक वा क्लाउड सिंक नाही.
Data is stored on this device only.|डेटा केवल इस डिवाइस पर है।|डेटा फक्त या डिव्हाइसवर आहे.
Search workspace|कार्यस्थल खोजें|कार्यक्षेत्र शोधा
Business settings|व्यापार सेटिंग्स|व्यवसाय सेटिंग्ज
Profile settings|प्रोफ़ाइल सेटिंग्स|प्रोफाइल सेटिंग्ज
Manage demo plan|डेमो प्लान प्रबंधित करें|डेमो योजना व्यवस्थापित करा
Exit to website|वेबसाइट पर जाएँ|वेबसाइटवर जा
Manage your business profile and local demo data.|व्यापार प्रोफ़ाइल और स्थानीय डेमो डेटा प्रबंधित करें।|व्यवसाय प्रोफाइल व स्थानिक डेमो डेटा व्यवस्थापित करा.
Your daily priorities, automatically generated from local business data.|स्थानीय व्यापार डेटा से दैनिक प्राथमिकताएँ।|स्थानिक व्यवसाय डेटावर आधारित दैनंदिन प्राधान्ये.
Record sales, create bills and update stock in one step.|बिक्री, बिल और स्टॉक एक साथ दर्ज करें।|विक्री, बिल व साठा एकाच वेळी नोंदवा.
Record supplier purchases and update stock cost automatically.|आपूर्तिकर्ता खरीद और स्टॉक लागत अपडेट करें।|पुरवठादार खरेदी व साठा किंमत नोंदवा.
Track outstanding balances and record partial settlements without double-counting sales.|बकाया और आंशिक भुगतान दर्ज करें, बिक्री दोबारा न गिनें।|बाकी व अंशतः भरणा नोंदवा, विक्री दुबार मोजू नका.
Keep supplier details, order reminders and compare recorded purchase rates.|आपूर्तिकर्ता, खरीद अनुस्मारक और दर तुलना।|पुरवठादार, खरेदी स्मरणपत्रे व दर तुलना.
Review recorded taxes and export a summary for your accountant.|दर्ज कर देखें और अकाउंटेंट के लिए रिपोर्ट डाउनलोड करें।|नोंदवलेले कर पहा व लेखापालासाठी अहवाल डाउनलोड करा.
See the value your business has verified, separately from estimated sales opportunities.|सत्यापित लाभ और अनुमानित अवसर अलग देखें।|पडताळलेला लाभ व अंदाजित संधी वेगळ्या पहा.
Identify customers who have not purchased recently and follow up with consent.|हाल में खरीद नहीं करने वाले ग्राहकों से सहमति के साथ संपर्क करें।|अलीकडे खरेदी न केलेल्या ग्राहकांशी संमतीने संपर्क करा.
A transparent statistical forecast from your recorded sales.|दर्ज बिक्री पर आधारित सांख्यिक अनुमान।|नोंदवलेल्या विक्रीवर आधारित सांख्यिक अंदाज.
Create a digital visiting card using your business profile.|व्यापार प्रोफ़ाइल से डिजिटल कार्ड बनाएँ।|व्यवसाय प्रोफाइलवरून डिजिटल कार्ड तयार करा.
Extract printed English text from a bill image on your device.|डिवाइस पर बिल का प्रिंटेड अंग्रेज़ी टेक्स्ट निकालें।|डिव्हाइसवर बिलातील छापील इंग्रजी मजकूर काढा.
Track business introductions and preview founder membership.|रेफरल और संस्थापक सदस्यता डेमो देखें।|रेफरल व संस्थापक सदस्यता डेमो पहा.
Action Centre|कार्य केंद्र|कृती केंद्र
Customer retention|ग्राहक संबंध|ग्राहक संबंध
Growth Studio|विकास स्टूडियो|वाढ स्टुडिओ
Won enquiry value|सफल पूछताछ मूल्य|यशस्वी चौकशी मूल्य
months|महीने|महिने
No discount assumed|कोई छूट नहीं|सवलत गृहीत नाही
Daily business management|दैनिक व्यापार प्रबंधन|दैनंदिन व्यवसाय व्यवस्थापन
Business management and growth|व्यापार प्रबंधन और विकास|व्यवसाय व्यवस्थापन व वाढ
Limited first 50 businesses|पहले 50 व्यापार|पहिले 50 व्यवसाय
Simple, affordable packages for every stage of your business.|व्यापार के हर चरण के लिए किफायती प्लान।|व्यवसायाच्या प्रत्येक टप्प्यासाठी परवडणाऱ्या योजना.
Preview only. Proposed first 50 founder businesses, ₹299/month for 12 months. Prices exclude applicable GST. No payment is collected or plan enforced in this local demo.|केवल डेमो। पहले 50 फाउंडर व्यापारों के लिए 12 माह ₹299/माह। लागू जीएसटी अलग। भुगतान या प्लान लागू नहीं होता।|केवळ डेमो. पहिल्या 50 फाउंडर व्यवसायांसाठी 12 महिने ₹299/महिना. लागू जीएसटी वेगळा. देयक किंवा योजना लागू होत नाही.
Choose your interface language.|अपनी भाषा चुनें।|तुमची भाषा निवडा.
GSTIN (optional)|जीएसटीआईएन (वैकल्पिक)|जीएसटीआयएन (ऐच्छिक)
UPI ID (optional)|यूपीआई आईडी (वैकल्पिक)|यूपीआय आयडी (ऐच्छिक)
SMART BILLING|स्मार्ट बिलिंग|स्मार्ट बिलिंग
PURCHASE MANAGEMENT|खरीद प्रबंधन|खरेदी व्यवस्थापन
SUBSCRIPTION|सदस्यता|सदस्यता
SALES GROWTH|बिक्री विकास|विक्री वाढ
BUSINESS INTELLIGENCE|व्यापार विश्लेषण|व्यवसाय विश्लेषण
DEMANDRADAR|माँग विश्लेषण|मागणी विश्लेषण
REPEATIFY|ग्राहक संबंध|ग्राहक संबंध
QUOTEPILOT|कोटेशन प्रबंधक|दरपत्रक व्यवस्थापक
STOCKRESCUE|स्टॉक विश्लेषण|साठा विश्लेषण
BUSINESSDNA|व्यापार ज्ञान|व्यवसाय ज्ञान
New enquiry|नई पूछताछ|नवीन चौकशी
Product / requirement|उत्पाद / आवश्यकता|उत्पादन / गरज
Estimated value (₹)|अनुमानित मूल्य (₹)|अंदाजित मूल्य (₹)
Enquiry date|पूछताछ की तारीख|चौकशी तारीख
Follow-up date|फ़ॉलो-अप तारीख|पाठपुरावा तारीख
Total enquiries|कुल पूछताछ|एकूण चौकशी
Pending|बाकी|प्रलंबित
All enquiries|सभी पूछताछ|सर्व चौकशी
Search customer or product|ग्राहक या उत्पाद खोजें|ग्राहक किंवा वस्तू शोधा
Delete enquiry?|पूछताछ हटाएँ?|चौकशी हटवायची?
Manage enquiries|पूछताछ प्रबंधित करें|चौकशी व्यवस्थापित करा
Your follow-up queue|आपकी फ़ॉलो-अप सूची|तुमची पाठपुरावा यादी
Due|देय|देय
Upcoming|आगामी|आगामी
Reschedule|समय बदलें|वेळ बदला
Mark won|सफल दर्ज करें|यशस्वी नोंदवा
Demand intelligence|माँग की जानकारी|मागणी विश्लेषण
Record enquiry|पूछताछ दर्ज करें|चौकशी नोंदवा
Missed opportunity value|छूटे अवसर का मूल्य|चुकलेल्या संधीचे मूल्य
Lost enquiries|छूटी पूछताछ|चुकलेल्या चौकशी
Requested products|माँगे गए उत्पाद|मागितलेली उत्पादने
Why sales were missed|बिक्री क्यों छूटी|विक्री का चुकली
Actionable insight|कार्रवाई योग्य सुझाव|कृतीयोग्य सूचना
Most requested products|सबसे अधिक माँगे गए उत्पाद|सर्वाधिक मागणीची उत्पादने
Requests|माँग|मागणी
Potential value|संभावित मूल्य|संभाव्य मूल्य
Track enquiries|पूछताछ ट्रैक करें|चौकशी नोंदवा
Create quotation|कोटेशन बनाएँ|दरपत्रक तयार करा
Follow up|फ़ॉलो-अप करें|पाठपुरावा करा
Stock health|स्टॉक स्थिति|साठा स्थिती
Detailed report|विस्तृत रिपोर्ट|सविस्तर अहवाल
Open follow-up queue|फ़ॉलो-अप सूची खोलें|पाठपुरावा यादी उघडा
Business score|व्यापार स्कोर|व्यवसाय गुणांकन
Enquiry outcomes|पूछताछ परिणाम|चौकशी परिणाम
Due follow-ups in period|अवधि के देय फ़ॉलो-अप|कालावधीतील देय पाठपुरावे
Lost potential value|छूटा संभावित मूल्य|चुकलेले संभाव्य मूल्य
Your performance breakdown|आपका प्रदर्शन|तुमची कामगिरी
Metric|माप|मापदंड
Meaning|अर्थ|अर्थ
Won enquiries|सफल पूछताछ|यशस्वी चौकशी
Current healthy stock|वर्तमान स्वस्थ स्टॉक|सध्याचा चांगला साठा
Closed enquiry conversion|बंद पूछताछ रूपांतरण|बंद चौकशी रूपांतरण
Healthy stock ratio|स्वस्थ स्टॉक अनुपात|चांगल्या साठ्याचे प्रमाण
Record sales, create bills and update stock in one step.|बिक्री, बिल और स्टॉक एक साथ दर्ज करें।|विक्री, बिल व साठा एकत्र नोंदवा.
Sales minus recorded cost; excludes expenses|बिक्री घटा लागत; खर्च शामिल नहीं|विक्री वजा खर्च किंमत; इतर खर्च वगळले
Not verified ITC|सत्यापित ITC नहीं|पडताळलेला ITC नाही
Transactions are saved locally with item and price snapshots.|लेनदेन और उत्पाद मूल्य स्थानीय रूप से सहेजे जाते हैं।|व्यवहार व वस्तू किंमती स्थानिकरित्या जतन होतात.
Record your first sale or purchase to see it here.|पहली बिक्री या खरीद दर्ज करें।|पहिली विक्री किंवा खरेदी नोंदवा.
Demo records only. No GST portal integration or verified tax invoice. Credit recovery is recorded separately.|केवल डेमो रिकॉर्ड। जीएसटी पोर्टल या सत्यापित कर बिल नहीं। उधारी वसूली अलग है।|केवळ डेमो नोंदी. जीएसटी पोर्टल वा पडताळलेले कर बिल नाही. उधारी वसुली वेगळी.
Stock, transaction and linked balances update together.|स्टॉक, लेनदेन और संबंधित बकाया एक साथ अपडेट होते हैं।|साठा, व्यवहार व संबंधित बाकी एकत्र अद्ययावत होतात.
Demonstration record — not a validated tax invoice.|डेमो रिकॉर्ड — सत्यापित कर बिल नहीं।|डेमो नोंद — पडताळलेले कर बिल नाही.
For existing debts only; do not duplicate unpaid invoices.|केवल पुराने बकाया; बिल दोबारा दर्ज न करें।|फक्त जुन्या बाकी; बिल दुबार नोंदवू नका.
Latest recorded discounted unit price per supplier; excludes taxes and delivery.|आपूर्तिकर्ता की नवीनतम छूट वाली दर; कर और डिलीवरी अलग।|पुरवठादाराची नवीनतम सवलतीची दर; कर व वाहतूक वगळली.
No purchase rates yet|अभी खरीद दर नहीं|अद्याप खरेदी दर नाही
Enter purchases from suppliers to compare prices.|दर तुलना के लिए खरीद दर्ज करें।|दर तुलनेसाठी खरेदी नोंदवा.
This is a record summary only, not GST liability, eligible ITC, filing, or a validated invoice. Consult your accountant.|केवल रिकॉर्ड सारांश, जीएसटी दायित्व या फाइलिंग नहीं। अकाउंटेंट से संपर्क करें।|केवळ नोंद सारांश, जीएसटी दायित्व वा फाइलिंग नाही. लेखापालाचा सल्ला घ्या.
Open a record to take action. Alerts clear when the underlying record is updated.|कार्रवाई के लिए रिकॉर्ड खोलें। अपडेट होने पर सूचना हटेगी।|कृतीसाठी नोंद उघडा. नोंद अद्ययावत झाल्यावर सूचना हटेल.
Smart insights use transparent business rules, not a paid AI model. Review each recommendation before acting.|सुझाव नियमों पर आधारित हैं, पेड AI नहीं। कार्रवाई से पहले जाँचें।|सूचना नियमांवर आधारित आहेत, पेड AI नाही. कृतीपूर्वी तपासा.
Only owner-confirmed entries, not automated attribution.|केवल मालिक द्वारा सत्यापित प्रविष्टियाँ।|फक्त मालकाने पडताळलेल्या नोंदी.
Use incremental gross profit or actual savings, not total sales or recovered debt. Do not record the same benefit twice.|वास्तविक बचत या अतिरिक्त सकल लाभ दर्ज करें; बिक्री या वसूली नहीं। दोबारा दर्ज न करें।|प्रत्यक्ष बचत किंवा अतिरिक्त स्थूल नफा नोंदवा; विक्री किंवा वसुली नाही. दुबार नोंदवू नका.
Record actual savings or incremental profit when you can confirm it.|पुष्टि होने पर वास्तविक बचत या अतिरिक्त लाभ दर्ज करें।|खात्री झाल्यावर प्रत्यक्ष बचत वा अतिरिक्त नफा नोंदवा.
Enter a benefit you can substantiate with a bill, enquiry or other evidence.|बिल या प्रमाण से साबित होने वाला लाभ दर्ज करें।|बिल किंवा पुराव्यावरून पडताळता येणारा लाभ नोंदवा.
Segments use last recorded purchase date. Contacted dates are recorded manually.|अंतिम खरीद की तारीख के आधार पर समूह। संपर्क तारीख स्वयं दर्ज करें।|शेवटच्या खरेदी तारखेवर आधारित गट. संपर्क तारीख स्वतः नोंदवा.
This tracks your shop customers. Platform-wide subscription retention requires the secure backend and is not simulated as real data.|यह दुकान के ग्राहक हैं। प्लेटफ़ॉर्म सदस्यता ट्रैकिंग के लिए बैकएंड आवश्यक है।|हे दुकानाचे ग्राहक आहेत. प्लॅटफॉर्म सदस्यता मागोव्यासाठी बॅकएंड आवश्यक.
Recorded net sales before GST over four complete seven-day periods.|चार पूरे सप्ताह की जीएसटी पूर्व शुद्ध बिक्री।|चार पूर्ण आठवड्यांची जीएसटीपूर्व निव्वळ विक्री.
Record sales on at least seven distinct days in the last 28 complete days to unlock a basic forecast.|अनुमान के लिए पिछले 28 दिनों में कम से कम सात दिन बिक्री दर्ज करें।|अंदाजासाठी मागील 28 दिवसांत किमान सात दिवस विक्री नोंदवा.
Estimate = net sales over 28 complete days divided by 28, multiplied by forecast days. Zero-record days are included. It does not model seasonality or future market changes.|अनुमान = 28 दिनों की बिक्री / 28 × पूर्वानुमान दिन। शून्य रिकॉर्ड वाले दिन शामिल हैं। मौसम या बाजार बदलाव शामिल नहीं।|अंदाज = 28 दिवसांची विक्री / 28 × अंदाज दिवस. शून्य नोंदीचे दिवस समाविष्ट. हंगाम वा बाजार बदल समाविष्ट नाही.
QR contains the contact details you entered. Only share information you want to make public.|QR में आपका दर्ज संपर्क है। केवल सार्वजनिक जानकारी साझा करें।|QR मध्ये नोंदवलेला संपर्क आहे. फक्त सार्वजनिक माहिती शेअर करा.
Local OCR: no image upload to an AI service. First scan downloads the OCR engine. Handwriting and non-English text may be inaccurate. Verify before using the result.|स्थानीय OCR: छवि किसी AI सेवा पर नहीं जाती। पहली बार स्कैनर डाउनलोड होगा। हस्तलिखित और गैर-अंग्रेज़ी टेक्स्ट गलत हो सकता है। जाँच करें।|स्थानिक OCR: प्रतिमा AI सेवेला पाठवली जात नाही. पहिल्या स्कॅनवेळी स्कॅनर डाउनलोड होईल. हस्तलिखित व इंग्रजीतर मजकूर चुकीचा असू शकतो. तपासा.
Correct any errors manually; scanning does not post accounting entries.|गलतियाँ स्वयं ठीक करें; स्कैन से खाते में एंट्री नहीं होती।|चुका स्वतः दुरुस्त करा; स्कॅनने खात्यात नोंद होत नाही.
Referral tracking is local demo only. No automatic credit, actual membership allocation or cash payout.|रेफरल केवल स्थानीय डेमो है। वास्तविक क्रेडिट, सदस्यता या भुगतान नहीं।|रेफरल फक्त स्थानिक डेमो. प्रत्यक्ष क्रेडिट, सदस्यता वा देयक नाही.
Actual availability and membership status require the backend.|वास्तविक उपलब्धता और सदस्यता के लिए बैकएंड आवश्यक।|प्रत्यक्ष उपलब्धता व सदस्यतेसाठी बॅकएंड आवश्यक.
Demo only. Use fictional data. Browser storage is not encrypted, authenticated or cloud-synced by the app.|केवल डेमो। काल्पनिक डेटा इस्तेमाल करें। सुरक्षित लॉगिन, एन्क्रिप्शन या क्लाउड सिंक नहीं।|केवळ डेमो. काल्पनिक डेटा वापरा. सुरक्षित लॉगिन, एन्क्रिप्शन वा क्लाउड सिंक नाही.
Bill files & manual billing|बिल फ़ाइलें और मैनुअल बिलिंग|बिल फाइल्स व मॅन्युअल बिलिंग
Export / share|निर्यात / साझा करें|निर्यात / शेअर करा
Download or share records|रिकॉर्ड डाउनलोड या साझा करें|नोंदी डाउनलोड किंवा शेअर करा
Download file|फ़ाइल डाउनलोड करें|फाइल डाउनलोड करा
Share file|फ़ाइल साझा करें|फाइल शेअर करा
Search name or phone|नाम या फ़ोन खोजें|नाव किंवा फोन शोधा
Account & sign-in|खाता और साइन-इन|खाते व साइन-इन
Customer support|ग्राहक सहायता|ग्राहक सहाय्य
Business logo (optional)|व्यापार का लोगो (वैकल्पिक)|व्यवसायाचा लोगो (ऐच्छिक)
Store address|दुकान का पता|दुकानचा पत्ता
Generated bill number|बिल क्रमांक|बिल क्रमांक
Original bill no. (optional)|मूल बिल नंबर (वैकल्पिक)|मूळ बिल क्रमांक (ऐच्छिक)
Bill date|बिल की तारीख|बिल दिनांक
Search existing customer / supplier|ग्राहक या आपूर्तिकर्ता खोजें|ग्राहक किंवा पुरवठादार शोधा
Party / customer name|पार्टी या ग्राहक का नाम|पार्टी किंवा ग्राहकाचे नाव
Contact details|संपर्क विवरण|संपर्क माहिती
Party address|पार्टी का पता|पार्टीचा पत्ता
Link inventory (optional)|स्टॉक से जोड़ें (वैकल्पिक)|स्टॉकशी जोडा (ऐच्छिक)
Product name|उत्पाद का नाम|उत्पादनाचे नाव
Quantity|मात्रा|प्रमाण
Unit price (₹)|प्रति यूनिट दर (₹)|प्रति युनिट दर (₹)
Unit cost (₹)|प्रति यूनिट लागत (₹)|प्रति युनिट खर्च (₹)
GST (optional)|जीएसटी (वैकल्पिक)|जीएसटी (ऐच्छिक)
Payment status|भुगतान स्थिति|पेमेंट स्थिती
Amount paid|भुगतान राशि|भरलेली रक्कम
Full store address|दुकान का पूरा पता|दुकानचा पूर्ण पत्ता
City / town|शहर / कस्बा|शहर / गाव
GST number (optional)|जीएसटी नंबर (वैकल्पिक)|जीएसटी क्रमांक (ऐच्छिक)
Mobile number|मोबाइल नंबर|मोबाईल क्रमांक
Yearly|वार्षिक|वार्षिक
year|वर्ष|वर्ष
Date-wise history|तारीख के अनुसार इतिहास|तारखेनुसार इतिहास
Date-wise business history|तारीख के अनुसार व्यापार इतिहास|तारखेनुसार व्यवसाय इतिहास
Find records from any saved date|किसी भी सहेजी गई तारीख के रिकॉर्ड खोजें|जतन केलेल्या तारखेच्या नोंदी शोधा
Open calendar|कैलेंडर खोलें|दिनदर्शिका उघडा
Calendar|कैलेंडर|दिनदर्शिका
Exact date|सटीक तारीख|अचूक तारीख
Date selection|तारीख का चयन|तारीख निवडा
Single date|एक तारीख|एक तारीख
Date range|तारीख की अवधि|तारखांचा कालावधी
From date|शुरू की तारीख|सुरुवातीची तारीख
To date|अंतिम तारीख|शेवटची तारीख
Business module|व्यापार अनुभाग|व्यवसाय विभाग
All dates|सभी तारीखें|सर्व तारखा
Back to module|अनुभाग पर वापस जाएँ|विभागाकडे परत जा
Search party, product or reference|पार्टी, उत्पाद या संदर्भ खोजें|पार्टी, उत्पादन किंवा संदर्भ शोधा
Recorded activity|दर्ज गतिविधि|नोंदवलेल्या क्रिया
matching records|मिलते रिकॉर्ड|जुळणाऱ्या नोंदी
No records for this selection|इस चयन के लिए कोई रिकॉर्ड नहीं|या निवडीसाठी नोंदी नाहीत
Choose another date, range or business module.|दूसरी तारीख, अवधि या विभाग चुनें।|दुसरी तारीख, कालावधी किंवा विभाग निवडा.
Find recorded business activity by date, date range, customer, supplier, product or reference.|तारीख, अवधि, ग्राहक, सप्लायर, उत्पाद या संदर्भ से गतिविधि खोजें।|तारीख, कालावधी, ग्राहक, पुरवठादार, उत्पादन किंवा संदर्भाने नोंदी शोधा.
From date must be on or before the to date.|शुरू की तारीख अंतिम तारीख से बाद की नहीं हो सकती।|सुरुवातीची तारीख शेवटच्या तारखेनंतर असू शकत नाही.
Show more records|और रिकॉर्ड दिखाएँ|आणखी नोंदी दाखवा
Download original bill|मूल बिल डाउनलोड करें|मूळ बिल डाउनलोड करा
Open related module|संबंधित अनुभाग खोलें|संबंधित विभाग उघडा
Paid at billing|बिल बनाते समय भुगतान|बिल करताना भरलेली रक्कम
Sales billed|बिक्री बिल की रकम|विक्री बिलाची रक्कम
Purchases billed|खरीद बिल की रकम|खरेदी बिलाची रक्कम
Payments received|भुगतान प्राप्त|प्राप्त देयके
Payments sent|भुगतान किए|केलेली देयके
Scheduled follow-up|निर्धारित फॉलो-अप|नियोजित फॉलो-अप
Last recorded contact|अंतिम दर्ज संपर्क|शेवटचा नोंदवलेला संपर्क
Knowledge last updated|ज्ञान का अंतिम अपडेट|माहिती शेवटची अद्ययावत
Bill photo saved|बिल की फोटो सहेजी|बिलचा फोटो जतन केला
Verified benefit entry|सत्यापित लाभ रिकॉर्ड|पडताळलेल्या लाभाची नोंद
Bill files|बिल फाइलें|बिल फायली
Impact|प्रभाव|परिणाम
Knowledge|व्यापार ज्ञान|व्यवसाय ज्ञान
Referrals|रेफरल|रेफरल
Amounts are recorded bill totals, not profit. Payment entries exclude amounts paid at billing. Latest statuses and notes are shown; historical stock snapshots and deleted records are not reconstructed.|राशियाँ बिल की कुल रकम हैं, लाभ नहीं। भुगतान प्रविष्टियों में बिल के समय का भुगतान शामिल नहीं है। नवीनतम स्थिति और नोट्स दिखते हैं; पुराना स्टॉक और हटाए गए रिकॉर्ड पुनर्निर्मित नहीं होते।|रक्कम बिलाची एकूण रक्कम आहे, नफा नाही. देयक नोंदींमध्ये बिल करताना भरलेली रक्कम नाही. सध्याची स्थिती आणि टिपा दाखवल्या आहेत; जुना साठा आणि हटवलेल्या नोंदी पुन्हा तयार होत नाहीत.
Bill file storage is unavailable. Other records are still shown.|बिल फाइल संग्रह उपलब्ध नहीं है। अन्य रिकॉर्ड दिख रहे हैं।|बिल फाइल संग्रह उपलब्ध नाही. इतर नोंदी दिसत आहेत.
`.trim().split('\n')
const dict=new Map<string,[string,string]>()
for(const row of entries){const [key,hi,mr]=row.split('|');if(key&&hi&&mr)dict.set(key,[hi,mr])}
export function translate(text:string,language:Language){const pair=dict.get(text);return language==='English'||!pair?text:pair[language==='Hindi'?0:1]}
export function useT(){const {data}=useBusiness();return (text:string)=>translate(text,data.profile.language)}
