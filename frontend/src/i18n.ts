import {useBusiness} from './store'
import type {Language} from './types'
// Offline dictionaries. Only interface labels are translated; user data remains unchanged.
const entries = `
Overview|अवलोकन|आढावा|Business ka overview
Home|होम|मुख्यपृष्ठ|Home
Workspace|कार्यस्थल|कार्यक्षेत्र|Business workspace
WORKSPACE|कार्यस्थल|कार्यक्षेत्र|WORKSPACE
DAILY BUSINESS|दैनिक व्यापार|दैनंदिन व्यवसाय|ROZ KA BUSINESS
GROW YOUR BUSINESS|व्यापार बढ़ाएँ|व्यवसाय वाढवा|BUSINESS BADHAYEIN
PREFERENCES|प्राथमिकताएँ|प्राधान्ये|SETTINGS
BUSINESS TOOLS|व्यापार उपकरण|व्यवसाय साधने|BUSINESS TOOLS
Sales & billing|बिक्री और बिलिंग|विक्री आणि बिलिंग|Bikri aur billing
Purchases|खरीद|खरेदी|Kharidi
Udhari & payments|उधारी और भुगतान|उधारी आणि देयके|Udhari aur payments
Udhari|उधारी|उधारी|Udhari
Suppliers|आपूर्तिकर्ता|पुरवठादार|Suppliers
Supplier|आपूर्तिकर्ता|पुरवठादार|Supplier
GST records|जीएसटी रिकॉर्ड|जीएसटी नोंदी|GST ka hisaab
Business Action Centre|व्यापार कार्य केंद्र|व्यवसाय कृती केंद्र|Business Action Centre
Monthly Impact Report|मासिक लाभ रिपोर्ट|मासिक लाभ अहवाल|Monthly Impact Report
Customer retention tracking|ग्राहक बनाए रखने की जानकारी|ग्राहक टिकवण्याचा मागोवा|Customer retention tracking
Retention|ग्राहक संबंध|ग्राहक संबंध|Retention
Sales forecasting|बिक्री का अनुमान|विक्रीचा अंदाज|Sales ka andaaza
Forecast|अनुमान|अंदाज|Forecast
My business card|मेरा बिज़नेस कार्ड|माझे व्यवसाय कार्ड|Mera business card
Bill scanner|बिल स्कैनर|बिल स्कॅनर|Bill scanner
Referral & Founder Club|रेफरल और संस्थापक क्लब|रेफरल आणि संस्थापक क्लब|Referral & Founder Club
Enquiries|पूछताछ|चौकशी|Enquiries
DemandRadar|माँग विश्लेषण|मागणी विश्लेषण|DemandRadar
Follow-ups|फ़ॉलो-अप|पाठपुरावा|Follow-ups
Follow-up|फ़ॉलो-अप|पाठपुरावा|Follow-up
Customers|ग्राहक|ग्राहक|Customers
Customer|ग्राहक|ग्राहक|Customer
Quotations|कोटेशन|दरपत्रके|Quotations
QuotePilot|कोटेशन प्रबंधक|दरपत्रक व्यवस्थापक|QuotePilot
StockRescue|स्टॉक विश्लेषण|साठा विश्लेषण|StockRescue
Inventory|स्टॉक|साठा|Inventory
Stock intelligence|स्टॉक की जानकारी|साठ्याची माहिती|Stock intelligence
BusinessDNA|व्यापार ज्ञान|व्यवसाय ज्ञान|BusinessDNA
Business knowledge|व्यापार ज्ञान|व्यवसाय ज्ञान|Business ka knowledge
Reports & Score|रिपोर्ट और स्कोर|अहवाल आणि गुणांकन|Reports & Score
Reports & business score|रिपोर्ट और व्यापार स्कोर|अहवाल आणि व्यवसाय गुणांकन|Reports & business score
Reports|रिपोर्ट|अहवाल|Reports
Plans & pricing|प्लान और कीमत|योजना आणि किंमत|Plans aur pricing
Settings|सेटिंग्स|सेटिंग्ज|Settings
Help & support|सहायता|मदत|Madad aur support
Getting started|शुरुआत करें|सुरुवात करा|Getting started
Admin preview|एडमिन डेमो|प्रशासक डेमो|Admin preview
More|और|अधिक|More
Language|भाषा|भाषा|Language
Theme|थीम|थीम|Theme
Light|हल्की|फिकट|Light
Dark|गहरी|गडद|Dark
System|डिवाइस के अनुसार|डिव्हाइसनुसार|System
English|English|English|English
Hindi|हिन्दी|हिन्दी|Hindi
Marathi|मराठी|मराठी|Marathi
Online|ऑनलाइन|ऑनलाइन|Online
Offline|ऑफ़लाइन|ऑफलाइन|Offline
Search anything|कुछ खोजें|काहीही शोधा|Kuch bhi khojein
Notifications|सूचनाएँ|सूचना|Notifications
Business owner|व्यापार मालिक|व्यवसाय मालक|Business owner
Get the app|ऐप प्राप्त करें|अ‍ॅप मिळवा|App install karein
App installed|ऐप इंस्टॉल है|अ‍ॅप स्थापित आहे|App installed hai
Install app|ऐप इंस्टॉल करें|अ‍ॅप स्थापित करा|App install karein
Public website|वेबसाइट|वेबसाइट|Public website
Demo workspace|डेमो कार्यस्थल|डेमो कार्यक्षेत्र|Demo workspace
Manage local data|स्थानीय डेटा प्रबंधित करें|स्थानिक डेटा व्यवस्थापित करा|Local data manage karein
Good to see you|नमस्ते|नमस्कार|Namaste
YOUR BUSINESS AT A GLANCE|आपके व्यापार की झलक|तुमच्या व्यवसायाचा आढावा|AAPKA BUSINESS EK NAZAR MEIN
Quick actions|त्वरित कार्य|जलद कृती|Quick actions
Today's sales|आज की बिक्री|आजची विक्री|Aaj ki bikri
Pending udhari|बकाया उधारी|बाकी उधारी|Baaki udhari
Stock value|स्टॉक मूल्य|साठ्याचे मूल्य|Stock ki value
Low stock|कम स्टॉक|कमी साठा|Kam stock
Before GST|जीएसटी से पहले|जीएसटीपूर्वी|Before GST
Outstanding customer balances|ग्राहकों की बकाया राशि|ग्राहकांची बाकी रक्कम|Outstanding customer balances
Recorded purchase cost|दर्ज खरीद लागत|नोंदवलेली खरेदी किंमत|Recorded purchase cost
At / below reorder point|न्यूनतम स्टॉक या उससे कम|किमान साठा किंवा त्यापेक्षा कमी|At / below reorder point
New bill|नया बिल|नवीन बिल|Naya bill
Add purchase|खरीद जोड़ें|खरेदी जोडा|Kharidi add karein
Mitra Smart Insights|मित्र व्यापार सुझाव|मित्र व्यवसाय सूचना|Mitra Smart Insights
Monthly sales|मासिक बिक्री|मासिक विक्री|Mahine ki sales
Open actions|बाकी कार्य|बाकी कृती|Pending kaam
See my actions|मेरे कार्य देखें|माझ्या कृती पहा|Mere kaam dekhein
Rule-based, using your recorded data.|दर्ज डेटा पर आधारित नियम।|नोंदवलेल्या माहितीवर आधारित नियम.|Aapke recorded data aur rules ke hisaab se.
Review your prioritized actions to reduce missed sales and payment delays.|बिक्री और भुगतान बेहतर करने के लिए प्राथमिक कार्य देखें।|विक्री व देयके सुधारण्यासाठी प्राधान्य कृती पहा.|Priority ke kaam dekhein, taaki sales na chhootein aur payments late na hon.
Keep recording transactions to discover useful opportunities.|अवसर खोजने के लिए लेनदेन दर्ज करते रहें।|संधी शोधण्यासाठी व्यवहार नोंदवत राहा.|Transactions record karte rahein, naye sales ke mauke milenge.
Do the important things first.|पहले महत्वपूर्ण कार्य करें।|महत्त्वाची कामे आधी करा.|Zaroori kaam pehle karein.
View all|सभी देखें|सर्व पहा|Sab dekhein
Needs attention|ध्यान आवश्यक|लक्ष आवश्यक|Dhyan dena hai
Reminders|अनुस्मारक|स्मरणपत्रे|Reminders
Growth opportunities|विकास के अवसर|वाढीच्या संधी|Growth opportunities
Today's action list|आज की कार्य सूची|आजची कृती यादी|Today's action list
Payment recovery|बकाया वसूली|बाकी वसुली|Udhari recovery
Supplier payment|आपूर्तिकर्ता भुगतान|पुरवठादार देयक|Supplier payment
Enquiry follow-up|पूछताछ फ़ॉलो-अप|चौकशी पाठपुरावा|Enquiry follow-up
Quotation follow-up|कोटेशन फ़ॉलो-अप|दरपत्रक पाठपुरावा|Quotation follow-up
Reconnect with customer|ग्राहक से पुनः संपर्क|ग्राहकाशी पुन्हा संपर्क|Customer se phir baat karein
Purchase reminder|खरीद अनुस्मारक|खरेदी स्मरणपत्र|Kharidi reminder
Slow-moving stock|धीमी बिक्री वाला स्टॉक|कमी विक्रीचा साठा|Slow-moving stock
Expiry alert|समाप्ति चेतावनी|मुदत संपण्याची सूचना|Expiry alert
You're all caught up|सभी कार्य पूरे|सर्व कामे पूर्ण|You're all caught up
No actions need attention right now.|अभी कोई आवश्यक कार्य नहीं।|सध्या आवश्यक कृती नाही.|Abhi koi pending action nahi hai.
Export CSV|CSV डाउनलोड|CSV डाउनलोड|Csv export karein
Export report|रिपोर्ट डाउनलोड|अहवाल डाउनलोड|Report export karein
Search transactions|लेनदेन खोजें|व्यवहार शोधा|Transactions khojein
Month|महीना|महिना|Mahina
All dates|सभी तारीखें|सर्व तारखा|Saari dates
Net sales|शुद्ध बिक्री|निव्वळ विक्री|Net sales
Net purchases|शुद्ध खरीद|निव्वळ खरेदी|Net purchases
Estimated gross profit|अनुमानित सकल लाभ|अंदाजित स्थूल नफा|Estimated gross profit
Recorded purchase tax|दर्ज खरीद कर|नोंदवलेला खरेदी कर|Recorded purchase tax
Outstanding customer dues|ग्राहक बकाया|ग्राहक बाकी|Outstanding customer dues
Outstanding supplier dues|आपूर्तिकर्ता बकाया|पुरवठादार बाकी|Outstanding supplier dues
All recorded balances|सभी दर्ज बकाया|सर्व नोंदवलेल्या बाकी रकमा|All recorded balances
Sales register|बिक्री रजिस्टर|विक्री नोंदवही|Sales register
Purchase register|खरीद रजिस्टर|खरेदी नोंदवही|Purchase register
Reference|संदर्भ|संदर्भ|Reference
Date|तारीख|तारीख|Date
Customer / supplier|ग्राहक / आपूर्तिकर्ता|ग्राहक / पुरवठादार|Customer / supplier
Net amount|शुद्ध राशि|निव्वळ रक्कम|Net amount
Total|कुल|एकूण|Kul rakam
Paid|भुगतान|भरलेले|Paid
Actions|कार्य|कृती|Actions
items|उत्पाद|वस्तू|items
Items|उत्पाद|वस्तू|Items
View bill|बिल देखें|बिल पहा|Bill dekhein
Bill preview|बिल का पूर्वावलोकन|बिल पूर्वावलोकन|Bill preview
No transactions yet|अभी लेनदेन नहीं|अद्याप व्यवहार नाहीत|Abhi koi transaction nahi
Walk-in / select customer|नकद / ग्राहक चुनें|थेट / ग्राहक निवडा|Walk-in / select customer
Select supplier|आपूर्तिकर्ता चुनें|पुरवठादार निवडा|Supplier chunein
Select party|खाता चुनें|खाते निवडा|Party chunein
Linked enquiry (optional)|संबंधित पूछताछ (वैकल्पिक)|संबंधित चौकशी (ऐच्छिक)|Linked enquiry (optional)
None|कोई नहीं|नाही|Koi nahi
Product|उत्पाद|उत्पादन|Product
Choose product|उत्पाद चुनें|उत्पादन निवडा|Product chunein
Qty|मात्रा|प्रमाण|Qty
Quantity|मात्रा|प्रमाण|Quantity
Unit price|इकाई मूल्य|प्रति नग किंमत|Unit price
Unit cost (₹)|प्रति यूनिट लागत (₹)|प्रति युनिट खर्च (₹)|Unit cost (₹)
Add item|उत्पाद जोड़ें|वस्तू जोडा|Item add karein
Remove item|हटाएँ|काढा|Remove item
Add products in inventory first.|पहले स्टॉक में उत्पाद जोड़ें।|आधी साठ्यात वस्तू जोडा.|Products in inventory first. add karein
Discount (%)|छूट (%)|सवलत (%)|Discount (%)
Discount|छूट|सवलत|Discount
GST mode|जीएसटी प्रकार|जीएसटी प्रकार|GST mode
GST rate (%)|जीएसटी दर (%)|जीएसटी दर (%)|GST rate (%)
Party GSTIN (optional)|ग्राहक जीएसटीआईएन (वैकल्पिक)|खाते जीएसटीआयएन (ऐच्छिक)|Party GSTIN (optional)
Intra-state|राज्य के भीतर|राज्यांतर्गत|Intra-state
Inter-state|अंतरराज्यीय|आंतरराज्यीय|Inter-state
Payment mode|भुगतान विधि|देयक पद्धत|Payment mode
Cash|नकद|रोख|Cash
Bank|बैंक|बँक|Bank
Credit|उधार|उधार|Credit
Partial payment / credit|आंशिक भुगतान / उधारी|अंशतः भरणा / उधारी|Partial payment / credit
Amount paid now|अभी भुगतान की राशि|आता भरलेली रक्कम|Abhi paid rakam
Due date|भुगतान तारीख|देय तारीख|Due date
Notes|नोट्स|नोंदी|Notes
Outstanding|बकाया|बाकी|Baaki rakam
Initial outstanding|प्रारंभिक बकाया|प्रारंभिक बाकी|Shuruaati baaki rakam
Save bill|बिल सहेजें|बिल जतन करा|Bill save karein
Save purchase|खरीद सहेजें|खरेदी जतन करा|Purchase save karein
Print / Save PDF|प्रिंट / PDF सहेजें|प्रिंट / PDF जतन करा|Print / PDF save karein
Amount|राशि|रक्कम|Rakam
Subtotal|उप कुल|उपएकूण|Subtotal
DEMO BILL|डेमो बिल|डेमो बिल|DEMO BILL
PURCHASE RECORD|खरीद रिकॉर्ड|खरेदी नोंद|PURCHASE RECORD
Add opening balance|प्रारंभिक बकाया जोड़ें|प्रारंभिक बाकी जोडा|Opening balance add karein
Supplier payable|आपूर्तिकर्ता को देय|पुरवठादाराला देय|Supplier payable
Overdue balances|समय से बकाया|मुदत पार बाकी|Overdue balances
Payment ledger|भुगतान खाता|देयक खाते|Payment ledger
Receivable|प्राप्त करना है|येणे|Lena hai
Payable|देना है|देणे|Dena hai
Open|खुला|बाकी|Open
Settled|चुकाया|पूर्ण|Chukta
All|सभी|सर्व|Sabhi
Original amount|मूल राशि|मूळ रक्कम|Original amount
Record payment|भुगतान दर्ज करें|देयक नोंदवा|Payment record karein
History|इतिहास|इतिहास|History
Manual|मैनुअल|स्वहस्ते|Manual
Sale|बिक्री|विक्री|Sale
Sales|बिक्री|विक्री|Sales
Purchase|खरीद|खरेदी|Purchase
Payment history|भुगतान इतिहास|देयक इतिहास|Payment history
No payments yet|अभी भुगतान नहीं|अद्याप भरणा नाही|Abhi koi payment nahi
Add supplier|आपूर्तिकर्ता जोड़ें|पुरवठादार जोडा|Supplier add karein
Supplier directory|आपूर्तिकर्ता सूची|पुरवठादार यादी|Supplier directory
Search suppliers|आपूर्तिकर्ता खोजें|पुरवठादार शोधा|Suppliers khojein
Contact|संपर्क|संपर्क|Contact
Next order|अगला ऑर्डर|पुढील ऑर्डर|Next order
Edit|संपादित करें|संपादित करा|Edit karein
Delete|हटाएँ|हटवा|Delete karein
Delete record?|रिकॉर्ड हटाएँ?|नोंद हटवायची?|Record? delete karein
Supplier rate comparison|आपूर्तिकर्ता दर तुलना|पुरवठादार दर तुलना|Supplier rate comparison
Supplier details|आपूर्तिकर्ता विवरण|पुरवठादार तपशील|Supplier details
Name|नाम|नाव|Naam
Phone|फ़ोन|फोन|Phone
Email|ईमेल|ईमेल|Email
Contact consent recorded|संपर्क की सहमति दर्ज है|संपर्काची संमती नोंदवली|Contact consent recorded
Recorded output GST|दर्ज बिक्री जीएसटी|नोंदवलेला विक्री जीएसटी|Recorded output GST
Recorded purchase GST|दर्ज खरीद जीएसटी|नोंदवलेला खरेदी जीएसटी|Recorded purchase GST
Records in period|अवधि के रिकॉर्ड|कालावधीतील नोंदी|Records in period
Tax summary|कर सारांश|कर सारांश|Tax summary
Tax|कर|कर|Tax
Record verified benefit|सत्यापित लाभ दर्ज करें|पडताळलेला लाभ नोंदवा|Verified benefit record karein
Verified benefits entered|दर्ज सत्यापित लाभ|नोंदवलेले पडताळलेले लाभ|Verified benefits entered
Subscription cost assumed|माना गया सदस्यता खर्च|गृहीत सदस्यता खर्च|Subscription cost assumed
Net recorded benefit|शुद्ध दर्ज लाभ|निव्वळ नोंदवलेला लाभ|Net recorded benefit
Missed sales potential|छूटी बिक्री की संभावना|चुकलेल्या विक्रीची शक्यता|Missed sales potential
Not included in verified benefit|सत्यापित लाभ में शामिल नहीं|पडताळलेल्या लाभात समाविष्ट नाही|Not included in verified benefit
Benefit breakdown|लाभ का विवरण|लाभाचे विश्लेषण|Benefit breakdown
Recovered enquiry profit|पूछताछ से वास्तविक लाभ|चौकशीतून प्रत्यक्ष नफा|Recovered enquiry profit
Supplier savings|आपूर्तिकर्ता से बचत|पुरवठादाराकडून बचत|Supplier savings
Repeat customer profit|दोबारा आए ग्राहक से लाभ|पुन्हा आलेल्या ग्राहकाकडून नफा|Repeat customer profit
Avoided stock loss|बचा हुआ स्टॉक नुकसान|टाळलेले साठा नुकसान|Avoided stock loss
Other verified benefit|अन्य सत्यापित लाभ|इतर पडताळलेला लाभ|Other verified benefit
Subscription value|सदस्यता का मूल्य|सदस्यतेचे मूल्य|Subscription value
Monthly subscription (₹)|मासिक सदस्यता (₹)|मासिक सदस्यता (₹)|Monthly subscription (₹)
Recorded benefit / fee|दर्ज लाभ / शुल्क|नोंदवलेला लाभ / शुल्क|Recorded benefit / fee
Based on entered evidence, not guaranteed returns.|दर्ज प्रमाण पर आधारित, लाभ की गारंटी नहीं।|नोंदवलेल्या पुराव्यावर आधारित, परताव्याची हमी नाही.|Aapke diye evidence par based hai; profit ki guarantee nahi.
Verified benefit log|सत्यापित लाभ रिकॉर्ड|पडताळलेला लाभ नोंदवही|Verified benefit log
Evidence / reference|प्रमाण / संदर्भ|पुरावा / संदर्भ|Evidence / reference
Category|श्रेणी|श्रेणी|Category
No verified benefit entries|अभी सत्यापित लाभ नहीं|अद्याप पडताळलेला लाभ नाही|No verified benefit entries
Active customers|सक्रिय ग्राहक|सक्रिय ग्राहक|Active customers
At risk 30+ days|30+ दिन से नहीं आए|30+ दिवस आले नाहीत|At risk 30+ days
Inactive 90+ days|90+ दिन से निष्क्रिय|90+ दिवस निष्क्रिय|Inactive 90+ days
Recorded repeat buyers|दोबारा खरीदने वाले|पुन्हा खरेदी करणारे|Recorded repeat buyers
At least two recorded sales|कम से कम दो दर्ज बिक्री|किमान दोन नोंदवलेल्या विक्री|At least two recorded sales
Customer activity|ग्राहक गतिविधि|ग्राहक क्रियाकलाप|Customer activity
Status|स्थिति|स्थिती|Status
Last purchase|आखिरी खरीद|शेवटची खरेदी|Last purchase
Recorded sales|दर्ज बिक्री|नोंदवलेली विक्री|Recorded sales
Last contacted|आखिरी संपर्क|शेवटचा संपर्क|Last contacted
Active|सक्रिय|सक्रिय|Active
Mark contacted|संपर्क दर्ज करें|संपर्क नोंदवा|Contacted mark karein
Record a completed follow-up?|पूरा हुआ फ़ॉलो-अप दर्ज करें?|पूर्ण झालेला पाठपुरावा नोंदवायचा?|A completed follow-up? record karein
No consent / valid phone|सहमति / वैध नंबर नहीं|संमती / वैध नंबर नाही|No consent / valid phone
Recorded sales (28 days)|दर्ज बिक्री (28 दिन)|नोंदवलेली विक्री (28 दिवस)|Recorded sales (28 days)
Next 7 days estimate|अगले 7 दिन का अनुमान|पुढील 7 दिवसांचा अंदाज|Next 7 days estimate
Next 30 days estimate|अगले 30 दिन का अनुमान|पुढील 30 दिवसांचा अंदाज|Next 30 days estimate
Weekly sales history|साप्ताहिक बिक्री इतिहास|साप्ताहिक विक्री इतिहास|Weekly sales history
Edit profile|प्रोफ़ाइल संपादित करें|प्रोफाइल संपादित करा|Profile edit karein
Brand|ब्रांड|ब्रँड|Brand
Mono|एकरंग|एकरंगी|Mono
Glow|चमक|चमक|Glow
Download PNG|PNG डाउनलोड|PNG डाउनलोड|Png download karein
Save contact|संपर्क सहेजें|संपर्क जतन करा|Contact save karein
Share|साझा करें|शेअर करा|Share
Card details copied.|कार्ड विवरण कॉपी हुआ।|कार्ड तपशील कॉपी झाले.|Card details copy ho gayi hain.
Powered by DukaanMitra AI|DukaanMitra AI द्वारा|DukaanMitra AI द्वारे|Powered by DukaanMitra AI
Choose bill photo|बिल की फ़ोटो चुनें|बिलाचा फोटो निवडा|Bill photo chunein
Select an image|छवि चुनें|प्रतिमा निवडा|An image chunein
JPG, PNG or WebP · up to 10 MB|JPG, PNG या WebP · 10 MB तक|JPG, PNG किंवा WebP · 10 MB पर्यंत|JPG, PNG yaa WebP · 10 MB tak
Preparing OCR engine|स्कैनर तैयार हो रहा है|स्कॅनर तयार होत आहे|Preparing OCR engine
Scan bill|बिल स्कैन करें|बिल स्कॅन करा|Scan bill
Scanning…|स्कैन हो रहा है…|स्कॅन होत आहे…|Scanning…
Review extracted text|निकाले गए टेक्स्ट की जाँच|काढलेल्या मजकुराची तपासणी|Review extracted text
Extracted text|निकाला गया टेक्स्ट|काढलेला मजकूर|Extracted text
Scanned text appears here|स्कैन किया टेक्स्ट यहाँ दिखेगा|स्कॅन केलेला मजकूर येथे दिसेल|Scanned text appears here
I have verified the text against the original bill.|मैंने मूल बिल से टेक्स्ट की जाँच की है।|मी मूळ बिलाशी मजकूर तपासला आहे.|Mainne mool bil se tekst kee jaanch kee hai.
Download text|टेक्स्ट डाउनलोड|मजकूर डाउनलोड|Text download karein
Enter purchase manually|खरीद स्वयं दर्ज करें|खरेदी स्वतः नोंदवा|Enter purchase manually
Add referral|रेफरल जोड़ें|रेफरल जोडा|Referral add karein
Referrals recorded|दर्ज रेफरल|नोंदवलेले रेफरल|Referrals recorded
Paid (demo)|भुगतान (डेमो)|भरणा (डेमो)|Paid (demo)
Real credits issued|वास्तविक क्रेडिट जारी|प्रत्यक्ष क्रेडिट जारी|Real credits issued
Invite a business|व्यापार को आमंत्रित करें|व्यवसायाला आमंत्रित करा|Invite a business
Copy referral link|रेफरल लिंक कॉपी करें|रेफरल लिंक कॉपी करा|Referral link copy karein
Referral link copied.|रेफरल लिंक कॉपी हुई।|रेफरल लिंक कॉपी झाली.|Referral link copy ho gaya hai.
Founder Growth|फाउंडर ग्रोथ|फाउंडर ग्रोथ|Founder Growth
Proposed founder offer|प्रस्तावित संस्थापक ऑफ़र|प्रस्तावित संस्थापक ऑफर|Proposed founder offer
Limited first 50 businesses · 12-month price protection · 7-day sample-data demo.|पहले 50 व्यापार · 12 माह तय दर · 7 दिन नमूना डेमो।|पहिले 50 व्यवसाय · 12 महिने निश्चित किंमत · 7 दिवस नमुना डेमो.|Pahale 50 business · 12 maah tay dar · 7 din namoonaa demo.
month|माह|महिना|mahina
View plans|प्लान देखें|योजना पहा|Plans dekhein
Referral records|रेफरल रिकॉर्ड|रेफरल नोंदी|Referral records
Referral details|रेफरल विवरण|रेफरल तपशील|Referral details
Business|व्यापार|व्यवसाय|Business
Referred|रेफर किया|रेफर केले|Referred
Interested|रुचि रखते हैं|स्वारस्य आहे|Interested
Save changes|बदलाव सहेजें|बदल जतन करा|Changes save karein
Cancel|रद्द करें|रद्द करा|Cancel
Close|बंद करें|बंद करा|Band karein
Confirm|पुष्टि करें|खात्री करा|Confirm karein
Nothing here yet|अभी कोई रिकॉर्ड नहीं|अद्याप नोंदी नाहीत|Abhi kuch nahi hai
Add a record to get started.|शुरू करने के लिए रिकॉर्ड जोड़ें।|सुरुवातीस नोंद जोडा.|Shuru karne ke liye record add karein.
Save profile|प्रोफ़ाइल सहेजें|प्रोफाइल जतन करा|Profile save karein
Business profile|व्यापार प्रोफ़ाइल|व्यवसाय प्रोफाइल|Business profile
Owner name|मालिक का नाम|मालकाचे नाव|Owner ka naam
Business name|व्यापार नाम|व्यवसायाचे नाव|Business ka naam
Industry|व्यापार श्रेणी|व्यवसाय श्रेणी|Business type
City|शहर|शहर|City
Business phone|व्यापार फ़ोन|व्यवसाय फोन|Business ka phone
Business email|व्यापार ईमेल|व्यवसाय ईमेल|Business ka email
Data & privacy|डेटा और गोपनीयता|डेटा आणि गोपनीयता|Data aur privacy
Export local data|स्थानीय डेटा डाउनलोड|स्थानिक डेटा डाउनलोड|Local data export karein
Restore demo sample data|डेमो डेटा पुनर्स्थापित करें|डेमो डेटा पूर्ववत करा|Demo sample data restore karein
Clear business records|व्यापार रिकॉर्ड साफ़ करें|व्यवसाय नोंदी साफ करा|Business records clear karein
Profile saved locally.|प्रोफ़ाइल स्थानीय रूप से सहेजी गई।|प्रोफाइल स्थानिकरित्या जतन झाली.|Profile device par save ho gayi.
Add customer|ग्राहक जोड़ें|ग्राहक जोडा|Customer add karein
Customer records|ग्राहक रिकॉर्ड|ग्राहक नोंदी|Customer records
Recorded lifetime spend|दर्ज कुल खर्च|नोंदवलेला एकूण खर्च|Recorded lifetime spend
Customer directory|ग्राहक सूची|ग्राहक यादी|Customer directory
Search customers|ग्राहक खोजें|ग्राहक शोधा|Customers khojein
New|नया|नवीन|Naya
Regular|नियमित|नियमित|Regular
Inactive|निष्क्रिय|निष्क्रिय|Inactive
Lifetime spend|कुल खरीद|एकूण खरेदी|Lifetime spend
Contact consent|संपर्क सहमति|संपर्क संमती|Contact consent
Granted|स्वीकृत|मान्य|Granted
Not recorded|दर्ज नहीं|नोंद नाही|Not recorded
Edit customer|ग्राहक संपादित करें|ग्राहक संपादित करा|Customer edit karein
Phone (optional)|फ़ोन (वैकल्पिक)|फोन (ऐच्छिक)|Phone (optional)
Lifetime spend (₹)|कुल खरीद (₹)|एकूण खरेदी (₹)|Lifetime spend (₹)
Save customer|ग्राहक सहेजें|ग्राहक जतन करा|Customer save karein
Add product|उत्पाद जोड़ें|उत्पादन जोडा|Product add karein
Import CSV|CSV आयात|CSV आयात|Csv import karein
Recorded stock value|दर्ज स्टॉक मूल्य|नोंदवलेले साठा मूल्य|Recorded stock value
Aged stock value (90+ days)|पुराना स्टॉक मूल्य (90+ दिन)|जुना साठा मूल्य (90+ दिवस)|Aged stock value (90+ days)
Product stock health|स्टॉक की स्थिति|साठ्याची स्थिती|Product stock health
Search products|उत्पाद खोजें|उत्पादन शोधा|Products khojein
Healthy|स्वस्थ|योग्य|Healthy
Aged stock|पुराना स्टॉक|जुना साठा|Aged stock
Days since sale|बिक्री के बाद दिन|विक्रीनंतरचे दिवस|Days since sale
Health|स्थिति|स्थिती|Health
Product stock|उत्पाद स्टॉक|उत्पादन साठा|Product stock
Product name|उत्पाद का नाम|उत्पादनाचे नाव|Product name
Last sold|अंतिम बिक्री|शेवटची विक्री|Last sold
Reorder level|न्यूनतम स्टॉक|किमान साठा|Reorder level
Expiry date (optional)|समाप्ति तारीख (वैकल्पिक)|मुदत तारीख (ऐच्छिक)|Expiry date (optional)
New quotation|नया कोटेशन|नवीन दरपत्रक|New quotation
Total quotation value|कुल कोटेशन मूल्य|एकूण दरपत्रक मूल्य|Total quotation value
Accepted value|स्वीकृत राशि|स्वीकृत रक्कम|Accepted value
Sent and awaiting reply|भेजा, जवाब बाकी|पाठवले, उत्तर बाकी|Sent and awaiting reply
All quotations|सभी कोटेशन|सर्व दरपत्रके|All quotations
Search quotation|कोटेशन खोजें|दरपत्रक शोधा|Quotation khojein
Draft|मसौदा|मसुदा|Draft
Sent|भेजा|पाठवले|Sent
Accepted|स्वीकृत|स्वीकृत|Accepted
Declined|अस्वीकृत|नाकारले|Declined
Quotation|कोटेशन|दरपत्रक|Quotation
Valid until|वैधता|वैधता|Valid until
Quotation preview|कोटेशन पूर्वावलोकन|दरपत्रक पूर्वावलोकन|Quotation preview
Quotation details|कोटेशन विवरण|दरपत्रक तपशील|Quotation details
Customer name|ग्राहक नाम|ग्राहक नाव|Customer name
Total estimate|कुल अनुमान|एकूण अंदाज|Total estimate
Additional terms|अतिरिक्त शर्तें|अतिरिक्त अटी|Additional terms
Save quotation|कोटेशन सहेजें|दरपत्रक जतन करा|Quotation save karein
New note|नई नोट|नवीन नोंद|New note
Search your knowledge|ज्ञान खोजें|ज्ञान शोधा|Apni knowledge khojein
Title|शीर्षक|शीर्षक|Title
Your experience / instructions|अनुभव / निर्देश|अनुभव / सूचना|Your experience / instructions
Business knowledge note|व्यापार ज्ञान नोट|व्यवसाय ज्ञान नोंद|Business knowledge note
No matching notes|कोई नोट नहीं मिली|जुळणारी नोंद नाही|No matching notes
Add enquiry|पूछताछ जोड़ें|चौकशी जोडा|Enquiry add karein
Edit enquiry|पूछताछ संपादित करें|चौकशी संपादित करा|Enquiry edit karein
Search enquiries|पूछताछ खोजें|चौकशी शोधा|Enquiries khojein
Won|सफल|यशस्वी|Sale hui
Lost|छूटी|चुकली|Sale chhooti
Out of stock|स्टॉक नहीं|साठा नाही|Out of stock
Size unavailable|आकार उपलब्ध नहीं|आकार उपलब्ध नाही|Size unavailable
Price objection|कीमत पर आपत्ति|किंमतीवर आक्षेप|Price objection
Comparing options|विकल्प तुलना|पर्याय तुलना|Comparing options
Other|अन्य|इतर|Doosra
Reason|कारण|कारण|Reason
Value|मूल्य|मूल्य|Value
Estimated value|अनुमानित मूल्य|अंदाजित मूल्य|Estimated value
Save enquiry|पूछताछ सहेजें|चौकशी जतन करा|Enquiry save karein
Customer / product|ग्राहक / उत्पाद|ग्राहक / उत्पादन|Customer / product
Converted sales|बदल गई बिक्री|रूपांतरित विक्री|Converted sales
Open enquiries|खुली पूछताछ|प्रलंबित चौकशी|Open enquiries
Conversion rate|रूपांतरण दर|रूपांतरण दर|Conversion rate
Sales opportunities|बिक्री अवसर|विक्री संधी|Sales opportunities
Recent enquiries|हाल की पूछताछ|अलीकडील चौकशी|Recent enquiries
Follow-up queue|फ़ॉलो-अप सूची|पाठपुरावा यादी|Follow-up queue
Last 7 days|पिछले 7 दिन|मागील 7 दिवस|Last 7 days
Last 30 days|पिछले 30 दिन|मागील 30 दिवस|Last 30 days
Last 90 days|पिछले 90 दिन|मागील 90 दिवस|Last 90 days
Today's|आज का|आजचे|Today's
Today|आज|आज|Aaj
Overdue|समय से बकाया|मुदत पार|Overdue
Choose your growth plan|अपना प्लान चुनें|तुमची योजना निवडा|Your growth plan chunein
Demo|डेमो|डेमो|Demo
Starter|स्टार्टर|स्टार्टर|Starter
Growth|ग्रोथ|ग्रोथ|Growth
Pro|प्रो|प्रो|Pro
Free demo|मुफ्त डेमो|मोफत डेमो|Free demo
Monthly|मासिक|मासिक|Monthly
Quarterly|त्रैमासिक|तिमाही|Quarterly
Half-yearly|अर्धवार्षिक|सहामाही|Half-yearly
Yearly|वार्षिक|वार्षिक|Yearly
Current demo plan|वर्तमान डेमो प्लान|सध्याची डेमो योजना|Current demo plan
Select demo plan|डेमो प्लान चुनें|डेमो योजना निवडा|Demo plan chunein
Confirm demo plan|डेमो प्लान पुष्टि|डेमो योजना निश्चित करा|Demo plan confirm karein
Coming later|जल्द आ रहा है|लवकरच येत आहे|Coming later
Try the demo|डेमो आज़माएँ|डेमो वापरा|Demo try karein
Smart billing and sales|स्मार्ट बिलिंग और बिक्री|स्मार्ट बिलिंग व विक्री|Smart billing aur sales
Purchase and supplier management|खरीद और आपूर्तिकर्ता प्रबंधन|खरेदी व पुरवठादार व्यवस्थापन|Kharidi aur supplier ka hisaab
Udhari and payment tracking|उधारी और भुगतान रिकॉर्ड|उधारी व देयक मागोवा|Udhari aur payments track karein
Basic inventory and GST records|बेसिक स्टॉक और जीएसटी रिकॉर्ड|मूलभूत साठा व जीएसटी नोंदी|Stock aur GST ka basic hisaab
Digital business card|डिजिटल व्यापार कार्ड|डिजिटल व्यवसाय कार्ड|Digital business card
Manual WhatsApp sharing|मैनुअल WhatsApp शेयरिंग|स्वहस्ते WhatsApp शेअरिंग|Manual WhatsApp sharing
Basic reports|बेसिक रिपोर्ट|मूलभूत अहवाल|Basic reports
Everything in Starter|स्टार्टर के सभी फीचर|स्टार्टरची सर्व वैशिष्ट्ये|Starter ke saare features
Everything in Growth|ग्रोथ के सभी फीचर|ग्रोथची सर्व वैशिष्ट्ये|Everything in Growth
Business Action Centre & Impact Report|कार्य केंद्र और लाभ रिपोर्ट|कृती केंद्र व लाभ अहवाल|Zaroori kaam aur Monthly Impact Report
DemandRadar & QuotePilot|माँग और कोटेशन प्रबंधन|मागणी व दरपत्रक व्यवस्थापन|DemandRadar & QuotePilot
StockRescue & BusinessDNA|स्टॉक और व्यापार ज्ञान|साठा व व्यवसाय ज्ञान|StockRescue & BusinessDNA
Retention and statistical forecasting|ग्राहक संबंध और अनुमान|ग्राहक संबंध व सांख्यिक अंदाज|Customers ko wapas laayein aur sales forecast dekhein
Local bill scanner beta|स्थानीय बिल स्कैनर बीटा|स्थानिक बिल स्कॅनर बीटा|Local bill scanner beta
Advanced reports and business score|उन्नत रिपोर्ट और व्यापार स्कोर|प्रगत अहवाल व व्यवसाय गुणांकन|Advanced reports aur business score
Multi-branch management|कई शाखाओं का प्रबंधन|अनेक शाखांचे व्यवस्थापन|Multi-branch management
Staff permissions|कर्मचारी अनुमतियाँ|कर्मचारी परवानग्या|Staff permissions
Priority support|प्राथमिक सहायता|प्राधान्य मदत|Priority support
12-month price protection|12 महीने निश्चित कीमत|12 महिने निश्चित किंमत|12 mahine price fix rahega
Initial setup assistance|शुरुआती सेटअप सहायता|प्रारंभिक सेटअप मदत|Shuruat mein setup ki madad
Samples only; no real account|केवल नमूना, वास्तविक खाता नहीं|केवळ नमुना, प्रत्यक्ष खाते नाही|Sirf sample data, asli account nahi
7-day sample-data demo|7 दिन नमूना डेमो|7 दिवस नमुना डेमो|7-day sample-data demo
Explore all local modules|सभी स्थानीय फीचर देखें|सर्व स्थानिक फीचर पहा|Explore all local modules
No payment collected|कोई भुगतान नहीं|देयक घेतले नाही|Koi payment nahi li gayi
Demo only. No payment, no cloud sync.|केवल डेमो। भुगतान या क्लाउड सिंक नहीं।|केवळ डेमो. देयक वा क्लाउड सिंक नाही.|Sirf demo. Koi payment ya cloud sync nahi.
Data is stored on this device only.|डेटा केवल इस डिवाइस पर है।|डेटा फक्त या डिव्हाइसवर आहे.|Data sirf is device par save hai.
Search workspace|कार्यस्थल खोजें|कार्यक्षेत्र शोधा|Workspace khojein
Business settings|व्यापार सेटिंग्स|व्यवसाय सेटिंग्ज|Business settings
Profile settings|प्रोफ़ाइल सेटिंग्स|प्रोफाइल सेटिंग्ज|Profile settings
Manage demo plan|डेमो प्लान प्रबंधित करें|डेमो योजना व्यवस्थापित करा|Manage demo plan
Exit to website|वेबसाइट पर जाएँ|वेबसाइटवर जा|Exit to website
Manage your business profile and local demo data.|व्यापार प्रोफ़ाइल और स्थानीय डेमो डेटा प्रबंधित करें।|व्यवसाय प्रोफाइल व स्थानिक डेमो डेटा व्यवस्थापित करा.|Apna business profile aur local demo data manage karein.
Your daily priorities, automatically generated from local business data.|स्थानीय व्यापार डेटा से दैनिक प्राथमिकताएँ।|स्थानिक व्यवसाय डेटावर आधारित दैनंदिन प्राधान्ये.|Aapke device par saved business data se roz ke zaroori kaam automatically dikhenge.
Record sales, create bills and update stock in one step.|बिक्री, बिल और स्टॉक एक साथ दर्ज करें।|विक्री, बिल व साठा एकत्र नोंदवा.|Ek hi step mein sale record karein, bill banayein aur stock update karein.
Record supplier purchases and update stock cost automatically.|आपूर्तिकर्ता खरीद और स्टॉक लागत अपडेट करें।|पुरवठादार खरेदी व साठा किंमत नोंदवा.|Supplier ki kharidi record karein aur stock cost automatically update karein.
Track outstanding balances and record partial settlements without double-counting sales.|बकाया और आंशिक भुगतान दर्ज करें, बिक्री दोबारा न गिनें।|बाकी व अंशतः भरणा नोंदवा, विक्री दुबार मोजू नका.|Baaki udhari aur partial payments record karein. Sale do baar count nahi hogi.
Keep supplier details, order reminders and compare recorded purchase rates.|आपूर्तिकर्ता, खरीद अनुस्मारक और दर तुलना।|पुरवठादार, खरेदी स्मरणपत्रे व दर तुलना.|Supplier details, order reminders aur kharidi ke rates ek jagah dekhein.
Review recorded taxes and export a summary for your accountant.|दर्ज कर देखें और अकाउंटेंट के लिए रिपोर्ट डाउनलोड करें।|नोंदवलेले कर पहा व लेखापालासाठी अहवाल डाउनलोड करा.|GST records dekhein aur accountant ke liye report download karein.
See the value your business has verified, separately from estimated sales opportunities.|सत्यापित लाभ और अनुमानित अवसर अलग देखें।|पडताळलेला लाभ व अंदाजित संधी वेगळ्या पहा.|Business ke confirmed fayde aur estimated sales ke mauke alag-alag dekhein.
Identify customers who have not purchased recently and follow up with consent.|हाल में खरीद नहीं करने वाले ग्राहकों से सहमति के साथ संपर्क करें।|अलीकडे खरेदी न केलेल्या ग्राहकांशी संमतीने संपर्क करा.|Jo customers kaafi din se nahi aaye, unki permission se follow-up karein.
A transparent statistical forecast from your recorded sales.|दर्ज बिक्री पर आधारित सांख्यिक अनुमान।|नोंदवलेल्या विक्रीवर आधारित सांख्यिक अंदाज.|Aapki recorded sales ke hisaab se future sales ka estimate.
Create a digital visiting card using your business profile.|व्यापार प्रोफ़ाइल से डिजिटल कार्ड बनाएँ।|व्यवसाय प्रोफाइलवरून डिजिटल कार्ड तयार करा.|Apni business profile se digital visiting card banayein.
Extract printed English text from a bill image on your device.|डिवाइस पर बिल का प्रिंटेड अंग्रेज़ी टेक्स्ट निकालें।|डिव्हाइसवर बिलातील छापील इंग्रजी मजकूर काढा.|Apne device par bill ki photo se printed English text nikaalein.
Track business introductions and preview founder membership.|रेफरल और संस्थापक सदस्यता डेमो देखें।|रेफरल व संस्थापक सदस्यता डेमो पहा.|Referrals track karein aur Founder membership ka demo dekhein.
Action Centre|कार्य केंद्र|कृती केंद्र|Action Centre
Customer retention|ग्राहक संबंध|ग्राहक संबंध|Customers ko wapas laayein
Growth Studio|विकास स्टूडियो|वाढ स्टुडिओ|Growth Studio
Won enquiry value|सफल पूछताछ मूल्य|यशस्वी चौकशी मूल्य|Won enquiry value
months|महीने|महिने|months
No discount assumed|कोई छूट नहीं|सवलत गृहीत नाही|No discount assumed
Daily business management|दैनिक व्यापार प्रबंधन|दैनंदिन व्यवसाय व्यवस्थापन|Roz ka business sambhalein
Business management and growth|व्यापार प्रबंधन और विकास|व्यवसाय व्यवस्थापन व वाढ|Business sambhalein aur badhayein
Limited first 50 businesses|पहले 50 व्यापार|पहिले 50 व्यवसाय|Pehle 50 businesses ke liye
Simple, affordable packages for every stage of your business.|व्यापार के हर चरण के लिए किफायती प्लान।|व्यवसायाच्या प्रत्येक टप्प्यासाठी परवडणाऱ्या योजना.|Business ke har stage ke liye simple aur affordable plans.
Preview only. Proposed first 50 founder businesses, {monthly}/month for 12 months. Prices exclude applicable GST. No payment is collected or plan enforced in this local demo.|केवल डेमो। पहले 50 फाउंडर व्यापारों के लिए 12 माह {monthly}/माह। लागू जीएसटी अलग। भुगतान या प्लान लागू नहीं होता।|केवळ डेमो. पहिल्या 50 फाउंडर व्यवसायांसाठी 12 महिने {monthly}/महिना. लागू जीएसटी वेगळा. देयक किंवा योजना लागू होत नाही.|Sirf preview. Pehle 50 Founder businesses ke liye 12 mahine tak {monthly}/month ka proposed offer. Applicable GST extra. Demo mein payment nahi li jaati aur plan lagu nahi hota.
Choose your interface language.|अपनी भाषा चुनें।|तुमची भाषा निवडा.|App ki language chunein.
GSTIN (optional)|जीएसटीआईएन (वैकल्पिक)|जीएसटीआयएन (ऐच्छिक)|GSTIN (optional)
UPI ID (optional)|यूपीआई आईडी (वैकल्पिक)|यूपीआय आयडी (ऐच्छिक)|UPI ID (optional)
SMART BILLING|स्मार्ट बिलिंग|स्मार्ट बिलिंग|SMART BILLING
PURCHASE MANAGEMENT|खरीद प्रबंधन|खरेदी व्यवस्थापन|PURCHASE MANAGEMENT
SUBSCRIPTION|सदस्यता|सदस्यता|SUBSCRIPTION
SALES GROWTH|बिक्री विकास|विक्री वाढ|SALES GROWTH
BUSINESS INTELLIGENCE|व्यापार विश्लेषण|व्यवसाय विश्लेषण|BUSINESS INTELLIGENCE
DEMANDRADAR|माँग विश्लेषण|मागणी विश्लेषण|DEMANDRADAR
REPEATIFY|ग्राहक संबंध|ग्राहक संबंध|REPEATIFY
QUOTEPILOT|कोटेशन प्रबंधक|दरपत्रक व्यवस्थापक|QUOTEPILOT
STOCKRESCUE|स्टॉक विश्लेषण|साठा विश्लेषण|STOCKRESCUE
BUSINESSDNA|व्यापार ज्ञान|व्यवसाय ज्ञान|BUSINESSDNA
New enquiry|नई पूछताछ|नवीन चौकशी|New enquiry
Product / requirement|उत्पाद / आवश्यकता|उत्पादन / गरज|Product / requirement
Estimated value (₹)|अनुमानित मूल्य (₹)|अंदाजित मूल्य (₹)|Estimated value (₹)
Enquiry date|पूछताछ की तारीख|चौकशी तारीख|Enquiry date
Follow-up date|फ़ॉलो-अप तारीख|पाठपुरावा तारीख|Follow-up date
Total enquiries|कुल पूछताछ|एकूण चौकशी|Total enquiries
Pending|बाकी|प्रलंबित|Pending
All enquiries|सभी पूछताछ|सर्व चौकशी|All enquiries
Search customer or product|ग्राहक या उत्पाद खोजें|ग्राहक किंवा वस्तू शोधा|Customer ya product khojein
Delete enquiry?|पूछताछ हटाएँ?|चौकशी हटवायची?|Enquiry delete karein?
Manage enquiries|पूछताछ प्रबंधित करें|चौकशी व्यवस्थापित करा|Manage enquiries
Your follow-up queue|आपकी फ़ॉलो-अप सूची|तुमची पाठपुरावा यादी|Your follow-up queue
Due|देय|देय|Due
Upcoming|आगामी|आगामी|Upcoming
Reschedule|समय बदलें|वेळ बदला|Reschedule
Mark won|सफल दर्ज करें|यशस्वी नोंदवा|Won mark karein
Demand intelligence|माँग की जानकारी|मागणी विश्लेषण|Demand intelligence
Record enquiry|पूछताछ दर्ज करें|चौकशी नोंदवा|Enquiry record karein
Missed opportunity value|छूटे अवसर का मूल्य|चुकलेल्या संधीचे मूल्य|Missed opportunity value
Lost enquiries|छूटी पूछताछ|चुकलेल्या चौकशी|Lost enquiries
Requested products|माँगे गए उत्पाद|मागितलेली उत्पादने|Requested products
Why sales were missed|बिक्री क्यों छूटी|विक्री का चुकली|Why sales were missed
Actionable insight|कार्रवाई योग्य सुझाव|कृतीयोग्य सूचना|Actionable insight
Most requested products|सबसे अधिक माँगे गए उत्पाद|सर्वाधिक मागणीची उत्पादने|Most requested products
Requests|माँग|मागणी|Requests
Potential value|संभावित मूल्य|संभाव्य मूल्य|Potential value
Track enquiries|पूछताछ ट्रैक करें|चौकशी नोंदवा|Track enquiries
Create quotation|कोटेशन बनाएँ|दरपत्रक तयार करा|Create quotation
Follow up|फ़ॉलो-अप करें|पाठपुरावा करा|Follow up
Stock health|स्टॉक स्थिति|साठा स्थिती|Stock health
Detailed report|विस्तृत रिपोर्ट|सविस्तर अहवाल|Detailed report
Open follow-up queue|फ़ॉलो-अप सूची खोलें|पाठपुरावा यादी उघडा|Open follow-up queue
Business score|व्यापार स्कोर|व्यवसाय गुणांकन|Business score
Enquiry outcomes|पूछताछ परिणाम|चौकशी परिणाम|Enquiry outcomes
Due follow-ups in period|अवधि के देय फ़ॉलो-अप|कालावधीतील देय पाठपुरावे|Due follow-ups in period
Lost potential value|छूटा संभावित मूल्य|चुकलेले संभाव्य मूल्य|Lost potential value
Your performance breakdown|आपका प्रदर्शन|तुमची कामगिरी|Your performance breakdown
Metric|माप|मापदंड|Metric
Meaning|अर्थ|अर्थ|Meaning
Won enquiries|सफल पूछताछ|यशस्वी चौकशी|Won enquiries
Current healthy stock|वर्तमान स्वस्थ स्टॉक|सध्याचा चांगला साठा|Current healthy stock
Closed enquiry conversion|बंद पूछताछ रूपांतरण|बंद चौकशी रूपांतरण|Closed enquiry conversion
Healthy stock ratio|स्वस्थ स्टॉक अनुपात|चांगल्या साठ्याचे प्रमाण|Healthy stock ratio
Sales minus recorded cost; excludes expenses|बिक्री घटा लागत; खर्च शामिल नहीं|विक्री वजा खर्च किंमत; इतर खर्च वगळले|Sales mein se recorded product cost ghata kar; doosre kharche shamil nahi.
Not verified ITC|सत्यापित ITC नहीं|पडताळलेला ITC नाही|Not verified ITC
Transactions are saved locally with item and price snapshots.|लेनदेन और उत्पाद मूल्य स्थानीय रूप से सहेजे जाते हैं।|व्यवहार व वस्तू किंमती स्थानिकरित्या जतन होतात.|Transactions device par item aur price details ke saath save hoti hain.
Record your first sale or purchase to see it here.|पहली बिक्री या खरीद दर्ज करें।|पहिली विक्री किंवा खरेदी नोंदवा.|Pehli sale ya kharidi record karein, yahan dikh jayegi.
Demo records only. No GST portal integration or verified tax invoice. Credit recovery is recorded separately.|केवल डेमो रिकॉर्ड। जीएसटी पोर्टल या सत्यापित कर बिल नहीं। उधारी वसूली अलग है।|केवळ डेमो नोंदी. जीएसटी पोर्टल वा पडताळलेले कर बिल नाही. उधारी वसुली वेगळी.|Sirf demo records. GST portal integration ya verified tax invoice nahi. Udhari ki recovery alag record hoti hai.
Stock, transaction and linked balances update together.|स्टॉक, लेनदेन और संबंधित बकाया एक साथ अपडेट होते हैं।|साठा, व्यवहार व संबंधित बाकी एकत्र अद्ययावत होतात.|Stock, transactions aur linked baaki balances ek saath update hote hain.
Demonstration record — not a validated tax invoice.|डेमो रिकॉर्ड — सत्यापित कर बिल नहीं।|डेमो नोंद — पडताळलेले कर बिल नाही.|Demo record — verified tax invoice nahi hai.
For existing debts only; do not duplicate unpaid invoices.|केवल पुराने बकाया; बिल दोबारा दर्ज न करें।|फक्त जुन्या बाकी; बिल दुबार नोंदवू नका.|Sirf purani udhari ke liye. Unpaid bills dobara record na karein.
Latest recorded discounted unit price per supplier; excludes taxes and delivery.|आपूर्तिकर्ता की नवीनतम छूट वाली दर; कर और डिलीवरी अलग।|पुरवठादाराची नवीनतम सवलतीची दर; कर व वाहतूक वगळली.|Har supplier ka latest recorded discount ke baad per-unit rate. Tax aur delivery extra.
No purchase rates yet|अभी खरीद दर नहीं|अद्याप खरेदी दर नाही|No purchase rates yet
Enter purchases from suppliers to compare prices.|दर तुलना के लिए खरीद दर्ज करें।|दर तुलनेसाठी खरेदी नोंदवा.|Rates compare karne ke liye supplier ki kharidi record karein.
This is a record summary only, not GST liability, eligible ITC, filing, or a validated invoice. Consult your accountant.|केवल रिकॉर्ड सारांश, जीएसटी दायित्व या फाइलिंग नहीं। अकाउंटेंट से संपर्क करें।|केवळ नोंद सारांश, जीएसटी दायित्व वा फाइलिंग नाही. लेखापालाचा सल्ला घ्या.|Yeh sirf records ki summary hai, GST liability, eligible ITC, filing ya verified invoice nahi. Apne accountant se check karein.
Open a record to take action. Alerts clear when the underlying record is updated.|कार्रवाई के लिए रिकॉर्ड खोलें। अपडेट होने पर सूचना हटेगी।|कृतीसाठी नोंद उघडा. नोंद अद्ययावत झाल्यावर सूचना हटेल.|Kaam karne ke liye record kholein. Record update hote hi alert hat jayega.
Smart insights use transparent business rules, not a paid AI model. Review each recommendation before acting.|सुझाव नियमों पर आधारित हैं, पेड AI नहीं। कार्रवाई से पहले जाँचें।|सूचना नियमांवर आधारित आहेत, पेड AI नाही. कृतीपूर्वी तपासा.|Smart suggestions business rules par based hain, paid AI par nahi. Har suggestion ko check karke action lein.
Only owner-confirmed entries, not automated attribution.|केवल मालिक द्वारा सत्यापित प्रविष्टियाँ।|फक्त मालकाने पडताळलेल्या नोंदी.|Sirf owner ke confirm kiye hue entries; automatic attribution nahi.
Use incremental gross profit or actual savings, not total sales or recovered debt. Do not record the same benefit twice.|वास्तविक बचत या अतिरिक्त सकल लाभ दर्ज करें; बिक्री या वसूली नहीं। दोबारा दर्ज न करें।|प्रत्यक्ष बचत किंवा अतिरिक्त स्थूल नफा नोंदवा; विक्री किंवा वसुली नाही. दुबार नोंदवू नका.|Sirf extra gross profit ya asli bachat record karein, total sales ya recover hui udhari nahi. Ek hi fayda dobara record na karein.
Record actual savings or incremental profit when you can confirm it.|पुष्टि होने पर वास्तविक बचत या अतिरिक्त लाभ दर्ज करें।|खात्री झाल्यावर प्रत्यक्ष बचत वा अतिरिक्त नफा नोंदवा.|Asli bachat ya extra profit confirm hone par record karein.
Enter a benefit you can substantiate with a bill, enquiry or other evidence.|बिल या प्रमाण से साबित होने वाला लाभ दर्ज करें।|बिल किंवा पुराव्यावरून पडताळता येणारा लाभ नोंदवा.|Aisa fayda record karein jise bill, enquiry ya doosre evidence se verify kar sakein.
Segments use last recorded purchase date. Contacted dates are recorded manually.|अंतिम खरीद की तारीख के आधार पर समूह। संपर्क तारीख स्वयं दर्ज करें।|शेवटच्या खरेदी तारखेवर आधारित गट. संपर्क तारीख स्वतः नोंदवा.|Customer groups last recorded purchase date par based hain. Contact ki date manually record karein.
This tracks your shop customers. Platform-wide subscription retention requires the secure backend and is not simulated as real data.|यह दुकान के ग्राहक हैं। प्लेटफ़ॉर्म सदस्यता ट्रैकिंग के लिए बैकएंड आवश्यक है।|हे दुकानाचे ग्राहक आहेत. प्लॅटफॉर्म सदस्यता मागोव्यासाठी बॅकएंड आवश्यक.|Yeh aapki dukaan ke customers ko track karta hai. DukaanMitraAI subscription retention ke liye secure backend chahiye; demo mein asli platform data nahi hai.
Recorded net sales before GST over four complete seven-day periods.|चार पूरे सप्ताह की जीएसटी पूर्व शुद्ध बिक्री।|चार पूर्ण आठवड्यांची जीएसटीपूर्व निव्वळ विक्री.|Pichhle chaar poore 7-day periods ki net sales, GST se pehle.
Record sales on at least seven distinct days in the last 28 complete days to unlock a basic forecast.|अनुमान के लिए पिछले 28 दिनों में कम से कम सात दिन बिक्री दर्ज करें।|अंदाजासाठी मागील 28 दिवसांत किमान सात दिवस विक्री नोंदवा.|Basic sales forecast ke liye pichhle 28 poore dinon mein kam se kam 7 alag dinon ki sales record karein.
Estimate = net sales over 28 complete days divided by 28, multiplied by forecast days. Zero-record days are included. It does not model seasonality or future market changes.|अनुमान = 28 दिनों की बिक्री / 28 × पूर्वानुमान दिन। शून्य रिकॉर्ड वाले दिन शामिल हैं। मौसम या बाजार बदलाव शामिल नहीं।|अंदाज = 28 दिवसांची विक्री / 28 × अंदाज दिवस. शून्य नोंदीचे दिवस समाविष्ट. हंगाम वा बाजार बदल समाविष्ट नाही.|Estimate = pichhle 28 poore dinon ki net sales / 28 × forecast ke din. Bina records wale din bhi count hote hain. Seasonal demand aur future market changes ismein shamil nahi.
QR contains the contact details you entered. Only share information you want to make public.|QR में आपका दर्ज संपर्क है। केवल सार्वजनिक जानकारी साझा करें।|QR मध्ये नोंदवलेला संपर्क आहे. फक्त सार्वजनिक माहिती शेअर करा.|QR mein aapki bhari hui contact details hain. Sirf wahi information share karein jo public karna chahte hain.
Local OCR: no image upload to an AI service. First scan downloads the OCR engine. Handwriting and non-English text may be inaccurate. Verify before using the result.|स्थानीय OCR: छवि किसी AI सेवा पर नहीं जाती। पहली बार स्कैनर डाउनलोड होगा। हस्तलिखित और गैर-अंग्रेज़ी टेक्स्ट गलत हो सकता है। जाँच करें।|स्थानिक OCR: प्रतिमा AI सेवेला पाठवली जात नाही. पहिल्या स्कॅनवेळी स्कॅनर डाउनलोड होईल. हस्तलिखित व इंग्रजीतर मजकूर चुकीचा असू शकतो. तपासा.|Local OCR: photo AI service par upload nahi hoti. Pehli scan par OCR engine download hota hai. Handwriting ya non-English text galat ho sakta hai; use karne se pehle check karein.
Correct any errors manually; scanning does not post accounting entries.|गलतियाँ स्वयं ठीक करें; स्कैन से खाते में एंट्री नहीं होती।|चुका स्वतः दुरुस्त करा; स्कॅनने खात्यात नोंद होत नाही.|Galtiyan manually correct karein; scan karne se accounting entry save nahi hoti.
Referral tracking is local demo only. No automatic credit, actual membership allocation or cash payout.|रेफरल केवल स्थानीय डेमो है। वास्तविक क्रेडिट, सदस्यता या भुगतान नहीं।|रेफरल फक्त स्थानिक डेमो. प्रत्यक्ष क्रेडिट, सदस्यता वा देयक नाही.|Referral tracking sirf local demo hai. Automatic credit, asli membership allocation ya cash payout nahi hota.
Actual availability and membership status require the backend.|वास्तविक उपलब्धता और सदस्यता के लिए बैकएंड आवश्यक।|प्रत्यक्ष उपलब्धता व सदस्यतेसाठी बॅकएंड आवश्यक.|Asli availability aur membership status ke liye backend chahiye.
Demo only. Use fictional data. Browser storage is not encrypted, authenticated or cloud-synced by the app.|केवल डेमो। काल्पनिक डेटा इस्तेमाल करें। सुरक्षित लॉगिन, एन्क्रिप्शन या क्लाउड सिंक नहीं।|केवळ डेमो. काल्पनिक डेटा वापरा. सुरक्षित लॉगिन, एन्क्रिप्शन वा क्लाउड सिंक नाही.|Yeh sirf demo hai. Sample data use karein. Secure login, encryption aur cloud sync abhi available nahi hain.
Bill files & manual billing|बिल फ़ाइलें और मैनुअल बिलिंग|बिल फाइल्स व मॅन्युअल बिलिंग|Bill files aur manual billing
Export / share|निर्यात / साझा करें|निर्यात / शेअर करा|Export / share karein
Download or share records|रिकॉर्ड डाउनलोड या साझा करें|नोंदी डाउनलोड किंवा शेअर करा|Records download ya share karein
Download file|फ़ाइल डाउनलोड करें|फाइल डाउनलोड करा|File download karein
Share file|फ़ाइल साझा करें|फाइल शेअर करा|Share file
Search name or phone|नाम या फ़ोन खोजें|नाव किंवा फोन शोधा|Name or phone khojein
Account & sign-in|खाता और साइन-इन|खाते व साइन-इन|Account aur login
Customer support|ग्राहक सहायता|ग्राहक सहाय्य|Customer support
Business logo (optional)|व्यापार का लोगो (वैकल्पिक)|व्यवसायाचा लोगो (ऐच्छिक)|Business logo (optional)
Store address|दुकान का पता|दुकानचा पत्ता|Dukaan ka address
Generated bill number|बिल क्रमांक|बिल क्रमांक|Generated bill number
Original bill no. (optional)|मूल बिल नंबर (वैकल्पिक)|मूळ बिल क्रमांक (ऐच्छिक)|Original bill no. (optional)
Bill date|बिल की तारीख|बिल दिनांक|Bill date
Search existing customer / supplier|ग्राहक या आपूर्तिकर्ता खोजें|ग्राहक किंवा पुरवठादार शोधा|Existing customer / supplier khojein
Party / customer name|पार्टी या ग्राहक का नाम|पार्टी किंवा ग्राहकाचे नाव|Party / customer name
Contact details|संपर्क विवरण|संपर्क माहिती|Contact details
Party address|पार्टी का पता|पार्टीचा पत्ता|Party address
Link inventory (optional)|स्टॉक से जोड़ें (वैकल्पिक)|स्टॉकशी जोडा (ऐच्छिक)|Link inventory (optional)
Unit price (₹)|प्रति यूनिट दर (₹)|प्रति युनिट दर (₹)|Unit price (₹)
GST (optional)|जीएसटी (वैकल्पिक)|जीएसटी (ऐच्छिक)|GST (optional)
Payment status|भुगतान स्थिति|पेमेंट स्थिती|Payment status
Amount paid|भुगतान राशि|भरलेली रक्कम|Amount paid
Full store address|दुकान का पूरा पता|दुकानचा पूर्ण पत्ता|Dukaan ka poora address
City / town|शहर / कस्बा|शहर / गाव|Shehar / town
GST number (optional)|जीएसटी नंबर (वैकल्पिक)|जीएसटी क्रमांक (ऐच्छिक)|GST number (optional)
Mobile number|मोबाइल नंबर|मोबाईल क्रमांक|Mobile number
year|वर्ष|वर्ष|saal
Date-wise history|तारीख के अनुसार इतिहास|तारखेनुसार इतिहास|Date-wise history
Date-wise business history|तारीख के अनुसार व्यापार इतिहास|तारखेनुसार व्यवसाय इतिहास|Date-wise business history
Find records from any saved date|किसी भी सहेजी गई तारीख के रिकॉर्ड खोजें|जतन केलेल्या तारखेच्या नोंदी शोधा|Kisi bhi saved date ka record khojein
Open calendar|कैलेंडर खोलें|दिनदर्शिका उघडा|Calendar kholein
Calendar|कैलेंडर|दिनदर्शिका|Calendar
Exact date|सटीक तारीख|अचूक तारीख|Exact date
Date selection|तारीख का चयन|तारीख निवडा|Date chunein
Single date|एक तारीख|एक तारीख|Ek date
Date range|तारीख की अवधि|तारखांचा कालावधी|Date range
From date|शुरू की तारीख|सुरुवातीची तारीख|Start date
To date|अंतिम तारीख|शेवटची तारीख|End date
Business module|व्यापार अनुभाग|व्यवसाय विभाग|Business section
Back to module|अनुभाग पर वापस जाएँ|विभागाकडे परत जा|Section par wapas
Search party, product or reference|पार्टी, उत्पाद या संदर्भ खोजें|पार्टी, उत्पादन किंवा संदर्भ शोधा|Party, product ya reference khojein
Recorded activity|दर्ज गतिविधि|नोंदवलेल्या क्रिया|Recorded activity
matching records|मिलते रिकॉर्ड|जुळणाऱ्या नोंदी|matching records
No records for this selection|इस चयन के लिए कोई रिकॉर्ड नहीं|या निवडीसाठी नोंदी नाहीत|Is selection ke liye records nahi hain
Choose another date, range or business module.|दूसरी तारीख, अवधि या विभाग चुनें।|दुसरी तारीख, कालावधी किंवा विभाग निवडा.|Doosri date, range ya business section chunein.
Find recorded business activity by date, date range, customer, supplier, product or reference.|तारीख, अवधि, ग्राहक, सप्लायर, उत्पाद या संदर्भ से गतिविधि खोजें।|तारीख, कालावधी, ग्राहक, पुरवठादार, उत्पादन किंवा संदर्भाने नोंदी शोधा.|Date, date range, customer, supplier, product ya reference se business records khojein.
From date must be on or before the to date.|शुरू की तारीख अंतिम तारीख से बाद की नहीं हो सकती।|सुरुवातीची तारीख शेवटच्या तारखेनंतर असू शकत नाही.|Start date end date ke baad nahi ho sakti.
Show more records|और रिकॉर्ड दिखाएँ|आणखी नोंदी दाखवा|Aur records dekhein
Download original bill|मूल बिल डाउनलोड करें|मूळ बिल डाउनलोड करा|Original bill download karein
Open related module|संबंधित अनुभाग खोलें|संबंधित विभाग उघडा|Related section kholein
Paid at billing|बिल बनाते समय भुगतान|बिल करताना भरलेली रक्कम|Paid at billing
Sales billed|बिक्री बिल की रकम|विक्री बिलाची रक्कम|Sales billed
Purchases billed|खरीद बिल की रकम|खरेदी बिलाची रक्कम|Purchases billed
Payments received|भुगतान प्राप्त|प्राप्त देयके|Payments received
Payments sent|भुगतान किए|केलेली देयके|Payments sent
Scheduled follow-up|निर्धारित फॉलो-अप|नियोजित फॉलो-अप|Scheduled follow-up
Last recorded contact|अंतिम दर्ज संपर्क|शेवटचा नोंदवलेला संपर्क|Last recorded contact
Knowledge last updated|ज्ञान का अंतिम अपडेट|माहिती शेवटची अद्ययावत|Knowledge last updated
Bill photo saved|बिल की फोटो सहेजी|बिलचा फोटो जतन केला|Bill photo saved
Verified benefit entry|सत्यापित लाभ रिकॉर्ड|पडताळलेल्या लाभाची नोंद|Verified benefit entry
Bill files|बिल फाइलें|बिल फायली|Bill files
Impact|प्रभाव|परिणाम|Impact
Knowledge|व्यापार ज्ञान|व्यवसाय ज्ञान|Knowledge
Referrals|रेफरल|रेफरल|Referrals
Amounts are recorded bill totals, not profit. Payment entries exclude amounts paid at billing. Latest statuses and notes are shown; historical stock snapshots and deleted records are not reconstructed.|राशियाँ बिल की कुल रकम हैं, लाभ नहीं। भुगतान प्रविष्टियों में बिल के समय का भुगतान शामिल नहीं है। नवीनतम स्थिति और नोट्स दिखते हैं; पुराना स्टॉक और हटाए गए रिकॉर्ड पुनर्निर्मित नहीं होते।|रक्कम बिलाची एकूण रक्कम आहे, नफा नाही. देयक नोंदींमध्ये बिल करताना भरलेली रक्कम नाही. सध्याची स्थिती आणि टिपा दाखवल्या आहेत; जुना साठा आणि हटवलेल्या नोंदी पुन्हा तयार होत नाहीत.|Amounts recorded bill totals hain, profit nahi. Payment entries mein bill banate waqt paid amount shamil nahi hai. Latest status aur notes dikhte hain; purane stock snapshots aur delete kiye records dobara nahi bante.
Bill file storage is unavailable. Other records are still shown.|बिल फाइल संग्रह उपलब्ध नहीं है। अन्य रिकॉर्ड दिख रहे हैं।|बिल फाइल संग्रह उपलब्ध नाही. इतर नोंदी दिसत आहेत.|Bill file storage abhi available nahi hai. Doosre records abhi bhi dikh rahe hain.
Close navigation|मेनू बंद करें|मेनू बंद करा|Menu band karein
Access your business on the go.|कहीं भी अपना व्यापार संभालें।|कुठूनही व्यवसाय सांभाळा.|Kahin bhi apna business sambhalein.
Close menu overlay|मेनू बंद करें|मेनू बंद करा|Menu band karein
Open navigation|मेनू खोलें|मेनू उघडा|Menu kholein
Account menu|खाता मेनू|खाते मेनू|Account menu
Offline mode. Local records remain available; no server sync yet.|ऑफ़लाइन मोड। स्थानीय रिकॉर्ड उपलब्ध हैं; सर्वर सिंक अभी नहीं है।|ऑफलाइन मोड. स्थानिक नोंदी उपलब्ध आहेत; सर्व्हर सिंक अद्याप नाही.|Offline mode. Aapke local records available hain; server sync abhi nahi hai.
Frontend demo v3.1|फ्रंटएंड डेमो v3.2|फ्रंटएंड डेमो v3.2|Frontend demo v3.2
Frontend demo v3.2|फ्रंटएंड डेमो v3.2|फ्रंटएंड डेमो v3.2|Frontend demo v3.2
Install DukaanMitra AI|DukaanMitra AI इंस्टॉल करें|DukaanMitra AI इंस्टॉल करा|DukaanMitra AI install karein
Use the browser’s installation option on your device.|अपने डिवाइस पर ब्राउज़र का इंस्टॉल विकल्प उपयोग करें।|तुमच्या डिव्हाइसवर ब्राउझरचा इंस्टॉल पर्याय वापरा.|Apne device ke browser ka install option use karein.
Android / desktop Chrome:|Android / डेस्कटॉप Chrome:|Android / डेस्कटॉप Chrome:|Android / desktop Chrome:
Open the browser menu and choose Install app or Add to home screen when available.|ब्राउज़र मेनू में ऐप इंस्टॉल या होम स्क्रीन पर जोड़ें चुनें।|ब्राउझर मेनूमधून अ‍ॅप इंस्टॉल किंवा होम स्क्रीनवर जोडा निवडा.|Browser menu se Install app ya Add to home screen chunein.
iPhone:|iPhone:|iPhone:|iPhone:
Open in Safari, tap Share, then Add to Home Screen.|Safari में खोलें, शेयर दबाएँ और होम स्क्रीन पर जोड़ें।|Safari मध्ये उघडा, शेअर दाबा आणि होम स्क्रीनवर जोडा.|Safari mein kholein, Share dabayein aur Add to Home Screen chunein.
Installation only works from a supported browser on HTTPS or localhost and after the production app has loaded.|इंस्टॉलेशन समर्थित ब्राउज़र में HTTPS या localhost पर ऐप लोड होने के बाद ही होता है।|इंस्टॉलेशन समर्थित ब्राउझरमध्ये HTTPS किंवा localhost वर अ‍ॅप लोड झाल्यावरच होते.|Install tabhi hoga jab supported browser mein HTTPS ya localhost par app load ho jaye.
Got it|समझ गया|समजले|Samajh gaya
Search pages or enquiry records|पेज या पूछताछ खोजें|पाने किंवा चौकशी शोधा|Page ya enquiry khojein
Save a bill photo instantly, then enter accurate details yourself. No OCR or cloud upload.|बिल की फोटो तुरंत सहेजें और सही जानकारी खुद भरें। OCR या क्लाउड अपलोड नहीं है।|बिलाचा फोटो लगेच जतन करा आणि अचूक माहिती स्वतः भरा. OCR किंवा क्लाउड अपलोड नाही.|Bill ka photo save karein, phir sahi details khud bharein. OCR ya cloud upload nahi hai.
Bill Files (|बिल फ़ाइलें (|बिल फायली (|Bill Files (
1. Capture or upload the original bill|1. असली बिल की फोटो लें या अपलोड करें|1. मूळ बिलाचा फोटो घ्या किंवा अपलोड करा|1. Asli bill ki photo lein ya upload karein
The original image stays in your device's Bill Files.|असली फोटो आपके डिवाइस की बिल फ़ाइलों में रहती है।|मूळ फोटो डिव्हाइसच्या बिल फायलींमध्ये राहतो.|Original photo device ki Bill Files mein rahegi.
Take bill photo|बिल की फोटो लें|बिलाचा फोटो घ्या|Bill ki photo lein
Upload bill image|बिल की फोटो अपलोड करें|बिलाचा फोटो अपलोड करा|Bill photo upload karein
Saving original photo…|असली फोटो सहेज रहे हैं…|मूळ फोटो जतन करत आहे…|Original photo save ho rahi hai…
Original bill|असली बिल|मूळ बिल|Asli bill
Saved on this device|इस डिवाइस पर सहेजा गया|या डिव्हाइसवर जतन केले|Is device par saved
Rotate|घुमाएँ|फिरवा|Rotate karein
View full image|पूरी फोटो देखें|पूर्ण फोटो पहा|Poori photo dekhein
Original photo|असली फोटो|मूळ फोटो|Original photo
Photo upload is optional for new digital bills. You can fill the form directly.|नए डिजिटल बिल के लिए फोटो वैकल्पिक है। फ़ॉर्म सीधे भर सकते हैं।|नवीन डिजिटल बिलासाठी फोटो ऐच्छिक आहे. फॉर्म थेट भरू शकता.|Naye digital bill ke liye photo optional hai. Seedha form bhar sakte hain.
Bill Files|बिल फ़ाइलें|बिल फायली|Bill Files
Original photos and linked local accounting records.|असली फोटो एवं उनसे जुड़े स्थानीय लेखा रिकॉर्ड।|मूळ फोटो व संबंधित स्थानिक लेखा नोंदी.|Original photos aur linked hisaab records.
Download original|असली फोटो डाउनलोड करें|मूळ फोटो डाउनलोड करा|Original download karein
Delete unlinked photo|बिना जुड़े फोटो हटाएँ|न जोडलेला फोटो हटवा|Unlinked photo delete karein
No bill photos saved|कोई बिल फोटो सहेजी नहीं गई|बिल फोटो जतन केलेला नाही|Koi bill photo saved nahi hai
2. Enter billing details|2. बिल की जानकारी भरें|2. बिलाची माहिती भरा|2. Billing details bharein
Automatically calculated totals and unique business-code bill number.|कुल रकम और व्यापार कोड वाला अलग बिल नंबर अपने आप बनता है।|एकूण रक्कम व व्यवसाय कोडसह वेगळा बिल क्रमांक आपोआप तयार होतो.|Total aur business-code bill number automatically banega.
Sales bill|बिक्री बिल|विक्री बिल|Bikri ka bill
Purchase bill|खरीद बिल|खरेदी बिल|Kharidi ka bill
Products & quantities|उत्पाद और मात्रा|उत्पादने व प्रमाण|Products aur quantity
Select an inventory item to update stock. Manually named items remain unlinked and do not alter stock. Enter their unit cost for sale profit estimates.|स्टॉक अपडेट के लिए स्टॉक उत्पाद चुनें। खुद नाम दिए उत्पाद स्टॉक नहीं बदलते। बिक्री लाभ के अनुमान के लिए उनकी लागत भरें।|साठा अपडेट करण्यासाठी साठ्यातील उत्पादन निवडा. स्वतः नाव दिलेल्या वस्तू साठा बदलत नाहीत. नफ्याच्या अंदाजासाठी त्यांची किंमत भरा.|Stock update ke liye inventory item chunein. Manual items stock nahi badalte. Profit estimate ke liye unit cost bharein.
Sr. no.|क्रमांक|अ. क्र.|Sr. no.
Manual product / service|मैन्युअल उत्पाद / सेवा|मॅन्युअल उत्पादन / सेवा|Manual product / service
Total price|कुल कीमत|एकूण किंमत|Kul keemat
Balance|बाकी रकम|बाकी रक्कम|Baaki rakam
Total bill amount|कुल बिल रकम|एकूण बिल रक्कम|Total bill rakam
Include optional handwritten signature lines on printed bill (not e-signature)|प्रिंट बिल पर वैकल्पिक हस्ताक्षर की लाइन रखें (ई-हस्ताक्षर नहीं)|प्रिंट बिलावर ऐच्छिक हस्ताक्षर ओळ ठेवा (ई-स्वाक्षरी नाही)|Print bill par signature ki line rakhein (e-signature nahi)
I have checked the details and confirm they are correct.|मैंने जानकारी जाँची और सही पाई है।|मी माहिती तपासली आहे आणि ती बरोबर आहे.|Maine details check ki hain aur sahi hain.
Save bill & preview|बिल सहेजें और देखें|बिल जतन करा व पहा|Bill save karke dekhein
Original bill image|असली बिल की फोटो|मूळ बिलाचा फोटो|Original bill photo
Report period|रिपोर्ट अवधि|अहवाल कालावधी|Report ka period
Enquiries and conversion performance|पूछताछ और बिक्री में बदलने का प्रदर्शन|चौकशी व विक्रीत रूपांतराचे काम|Enquiries aur sales conversion
Of closed enquiries|बंद हुई पूछताछ में से|बंद चौकशींपैकी|Closed enquiries mein se
Tracked enquiry values over time|समय के अनुसार दर्ज पूछताछ मूल्य|वेळेनुसार नोंदवलेले चौकशी मूल्य|Samay ke hisaab se enquiry value
Converted|बिक्री में बदली|विक्रीत रूपांतरित|Sales mein badli
Open / lost|खुली / छूटी|खुली / गमावलेली|Open / chhooti
BUSINESS INSIGHTS|व्यापार की जानकारी|व्यवसायाची माहिती|BUSINESS INSIGHTS
Your next|आपका अगला|तुमचे पुढचे|Aapka agla
smart move.|सही कदम।|स्मार्ट पाऊल.|smart kadam.
potential sale value|संभावित बिक्री मूल्य|संभाव्य विक्री मूल्य|possible sales value
Based on your tracked data|आपके दर्ज रिकॉर्ड पर आधारित|तुमच्या नोंदींवर आधारित|Aapke records ke hisaab se
Explore demand|माँग देखें|मागणी पहा|Demand dekhein
Capture every opportunity|हर मौका दर्ज करें|प्रत्येक संधी नोंदवा|Har mauka record karein
Send a professional estimate|प्रोफेशनल कोटेशन भेजें|व्यावसायिक दरपत्रक पाठवा|Professional quotation bhejein
customers due|ग्राहकों की बाकी रकम|ग्राहकांची बाकी रक्कम|customers ki baaki rakam
aged items|पुराने उत्पाद|जुने उत्पादन|purana stock
Keep every conversation moving|हर बातचीत आगे बढ़ाएँ|प्रत्येक संवाद पुढे न्या|Har conversation aage badhayein
Your most important conversations|आपकी सबसे ज़रूरी बातचीत|तुमचे महत्त्वाचे संवाद|Zaroori follow-ups
due|बाकी|बाकी|baaki
No follow-ups due today.|आज कोई फ़ॉलो-अप नहीं है।|आज पाठपुरावा बाकी नाही.|Aaj koi follow-up due nahi hai.
Record the customer’s request in a few seconds.|ग्राहक की माँग सेकंडों में दर्ज करें।|ग्राहकाची मागणी काही सेकंदांत नोंदवा.|Customer ki request kuch seconds mein record karein.
Walk-in customer|दुकान पर आया ग्राहक|दुकानात आलेला ग्राहक|Walk-in customer
e.g. White sneakers, size 9|जैसे सफेद जूते, साइज़ 9|उदा. पांढरे शूज, आकार 9|Jaise white sneakers, size 9
Any useful details|कोई उपयोगी जानकारी|उपयुक्त माहिती|Koi useful details
Customer agreed to be contacted about this enquiry.|ग्राहक ने पूछताछ के लिए संपर्क की अनुमति दी।|ग्राहकाने चौकशीबाबत संपर्कास संमती दिली.|Customer ne is enquiry ke liye contact karne ki permission di hai.
No matching enquiries|कोई मिलती पूछताछ नहीं|जुळणारी चौकशी नाही|Koi matching enquiry nahi
Try different filters or add a new enquiry.|दूसरा फ़िल्टर चुनें या नई पूछताछ जोड़ें।|दुसरा फिल्टर वापरा किंवा नवीन चौकशी जोडा.|Doosra filter try karein ya nayi enquiry add karein.
Track customer requests from first conversation to sale.|पहली बातचीत से बिक्री तक ग्राहकों की माँग दर्ज करें।|पहिल्या संवादापासून विक्रीपर्यंत ग्राहकांच्या मागण्या नोंदवा.|Pehli baat se sale tak customer ki request track karein.
All recorded enquiries|सभी दर्ज पूछताछ|सर्व नोंदवलेल्या चौकशा|Saari recorded enquiries
Never let a promising conversation slip away.|बिक्री का अच्छा मौका न चूकें।|विक्रीची चांगली संधी गमावू नका.|Achhi sale ka mauka mat chhodiye.
Messages are sent manually from your WhatsApp account. Contact only customers who gave permission.|संदेश आपके WhatsApp से स्वयं भेजे जाते हैं। केवल अनुमति देने वाले ग्राहकों से संपर्क करें।|मेसेज तुमच्या WhatsApp मधून स्वतः पाठवले जातात. फक्त संमती दिलेल्या ग्राहकांशी संपर्क करा.|Messages apne WhatsApp se manually bhejein. Sirf permission wale customers ko contact karein.
All clear!|सब ठीक है!|सर्व ठीक आहे!|Sab clear hai!
No follow-ups in this view.|इस दृश्य में कोई फ़ॉलो-अप नहीं।|या दृश्यात पाठपुरावा नाही.|Is view mein koi follow-up nahi.
Understand what customers wanted but couldn't buy.|जानें ग्राहक क्या चाहते थे पर खरीद नहीं पाए।|ग्राहकांना काय हवे होते पण घेता आले नाही हे समजा.|Samjhein customer kya chahta tha par kharid nahi paaya.
Potential, not confirmed loss|संभावित, पक्का नुकसान नहीं|संभाव्य, निश्चित नुकसान नाही|Possible loss, confirmed nahi
Potential opportunity value by reason|कारण के अनुसार संभावित मूल्य|कारणानुसार संभाव्य मूल्य|Reason ke hisaab se possible sale value
Rule-based recommendation|नियम आधारित सुझाव|नियमाधारित सूचना|Records par based salah
Review this leading cause, check product availability and decide whether to adjust your buying or selling strategy.|मुख्य कारण और उत्पाद उपलब्धता जाँचें, फिर खरीद या बिक्री रणनीति तय करें।|मुख्य कारण व उत्पादन उपलब्धता तपासा आणि खरेदी-विक्री धोरण ठरवा.|Main reason aur stock check karein, phir kharidi ya selling strategy decide karein.
Recommendations use recorded enquiries, not AI predictions.|सुझाव दर्ज पूछताछ पर आधारित हैं, AI भविष्यवाणी पर नहीं।|सूचना नोंदवलेल्या चौकशींवर आधारित आहेत, AI अंदाज नाहीत.|Salah recorded enquiries par based hai, AI prediction nahi.
Not enough data|पर्याप्त डेटा नहीं|पुरेशी माहिती नाही|Abhi data kam hai
Record lost enquiries first.|पहले छूटी पूछताछ दर्ज करें।|आधी गमावलेल्या चौकशा नोंदवा.|Pehle chhooti enquiries record karein.
Ranked by number of lost enquiries|छूटी पूछताछ की संख्या के अनुसार|गमावलेल्या चौकशी संख्येनुसार|Lost enquiries ki count ke hisaab se
Files contain the exported record details. Share only with authorized recipients. When native sharing is unavailable, download and attach the file manually.|फ़ाइल में रिकॉर्ड हैं। केवल अधिकृत लोगों को भेजें। सीधे शेयर न हो तो फ़ाइल डाउनलोड करके जोड़ें।|फाइलमध्ये नोंदी आहेत. फक्त अधिकृत व्यक्तींना पाठवा. थेट शेअर नसल्यास डाउनलोड करून जोडा.|File mein exported records hain. Sirf authorized logon ko bhejein. Sharing unavailable ho to download karke attach karein.
Preparing your file…|आपकी फ़ाइल तैयार हो रही है…|तुमची फाइल तयार होत आहे…|Aapki file ready ho rahi hai…
Price|कीमत|किंमत|Keemat
This month|इस महीने|या महिन्यात|Is mahine
Business logo preview|व्यापार लोगो पूर्वावलोकन|व्यवसाय लोगो पूर्वदृश्य|Business logo preview
Upload business logo|व्यापार लोगो अपलोड करें|व्यवसाय लोगो अपलोड करा|Business logo upload karein
PNG or JPG · optional · resized on device|PNG या JPG · वैकल्पिक · डिवाइस पर आकार बदलेगा|PNG किंवा JPG · ऐच्छिक · डिव्हाइसवर आकार बदलतो|PNG ya JPG · optional · device par resize hoga
Remove custom logo|अपना लोगो हटाएँ|स्वतःचा लोगो हटवा|Apna logo hatayein
Need help with DukaanMitraAI? Contact our team directly.|DukaanMitraAI में सहायता चाहिए? हमारी टीम से संपर्क करें।|DukaanMitraAI साठी मदत हवी? आमच्या टीमशी संपर्क करा.|DukaanMitraAI mein help chahiye? Hamari team se contact karein.
Call support|सहायता के लिए कॉल करें|मदतीसाठी कॉल करा|Support ko call karein
Email support|ईमेल सहायता|ईमेल मदत|Support ko email karein
Chat on WhatsApp|WhatsApp पर बात करें|WhatsApp वर बोला|WhatsApp par baat karein
Har Dukaandaar Ka AI-Powered Digital Munim|Har Dukaandaar Ka AI-Powered Digital Munim|Har Dukaandaar Ka AI-Powered Digital Munim|Har Dukaandaar Ka AI-Powered Digital Munim
Skip intro|परिचय छोड़ें|परिचय वगळा|Intro skip karein
Back|वापस|मागे|Peechhe
Next|आगे|पुढे|Aage
Set up my business|अपना व्यापार सेट करें|माझा व्यवसाय सेट करा|Apna business setup karein
Local demo · no payment required|स्थानीय डेमो · भुगतान नहीं चाहिए|स्थानिक डेमो · पैसे आवश्यक नाहीत|Local demo · payment ki zaroorat nahi
Workspace language|कार्यस्थल की भाषा|कार्यक्षेत्राची भाषा|Workspace ki language
Make your business your own.|अपने व्यापार को अपनी पहचान दें।|तुमच्या व्यवसायाला स्वतःची ओळख द्या.|Apne business ko apni pehchaan dein.
Set up the name, logo and details you want to see on your workspace and bills.|अपने कार्यस्थल और बिलों के लिए नाम, लोगो और जानकारी सेट करें।|कार्यक्षेत्र व बिलांसाठी नाव, लोगो आणि माहिती सेट करा.|Workspace aur bills ke liye apna naam, logo aur details set karein.
Your logo on the dashboard|डैशबोर्ड पर आपका लोगो|डॅशबोर्डवर तुमचा लोगो|Dashboard par aapka logo
Bills with business-specific numbers|व्यापार के अलग बिल नंबर|व्यवसायाचे वेगळे बिल क्रमांक|Business ke unique bill numbers
Choose your language|अपनी भाषा चुनें|तुमची भाषा निवडा|Apni language chunein
This is a local demo, not a verified account. Use sample business information. Existing records will be retained.|यह स्थानीय डेमो है, सत्यापित खाता नहीं। नमूना जानकारी उपयोग करें। मौजूदा रिकॉर्ड रहेंगे।|हा स्थानिक डेमो आहे, सत्यापित खाते नाही. नमुना माहिती वापरा. आधीच्या नोंदी राहतील.|Yeh local demo hai, verified account nahi. Sample details use karein. Existing records safe rahenge.
Business category|व्यापार श्रेणी|व्यवसाय प्रकार|Business category
Save profile & open dashboard|प्रोफ़ाइल सहेजें और डैशबोर्ड खोलें|प्रोफाइल जतन करा व डॅशबोर्ड उघडा|Profile save karke dashboard kholein
Skip setup — keep existing demo|सेटअप छोड़ें — मौजूदा डेमो रखें|सेटअप वगळा — सध्याचा डेमो ठेवा|Setup skip karein — existing demo rakhein
Mobile verification and Google sign-in will require the separate authenticated backend.|मोबाइल सत्यापन और Google साइन-इन के लिए सुरक्षित बैकएंड चाहिए।|मोबाइल पडताळणी व Google साइन-इनसाठी सुरक्षित बॅकएंड आवश्यक आहे.|Mobile verification aur Google sign-in ke liye secure backend chahiye.
Manage your local demo session and account options.|स्थानीय डेमो सत्र और खाते के विकल्प संभालें।|स्थानिक डेमो सत्र व खात्याचे पर्याय व्यवस्थापित करा.|Apna local demo session aur account options manage karein.
Your business|आपका व्यापार|तुमचा व्यवसाय|Aapka business
Local demo only. There is no authenticated user session. Mobile OTP, Google and email sign-in will be enabled after secure backend configuration. SMS verification may have usage charges. No credentials or OTPs are collected here.|केवल स्थानीय डेमो। कोई सत्यापित सत्र नहीं। सुरक्षित बैकएंड के बाद मोबाइल OTP, Google और ईमेल साइन-इन उपलब्ध होंगे। SMS के शुल्क हो सकते हैं। यहाँ पासवर्ड या OTP नहीं लिए जाते।|फक्त स्थानिक डेमो. सत्यापित सत्र नाही. सुरक्षित बॅकएंडनंतर मोबाइल OTP, Google आणि ईमेल साइन-इन उपलब्ध होतील. SMS शुल्क लागू शकते. येथे पासवर्ड किंवा OTP घेतले जात नाहीत.|Sirf local demo. Verified user session nahi hai. Secure backend ke baad mobile OTP, Google aur email sign-in milenge. SMS ka charge lag sakta hai. Yahan credentials ya OTP collect nahi hote.
Mobile OTP — unavailable|मोबाइल OTP — अनुपलब्ध|मोबाइल OTP — उपलब्ध नाही|Mobile OTP — abhi available nahi
Google sign-in — unavailable|Google साइन-इन — अनुपलब्ध|Google साइन-इन — उपलब्ध नाही|Google sign-in — abhi available nahi
Email sign-in — unavailable|ईमेल साइन-इन — अनुपलब्ध|ईमेल साइन-इन — उपलब्ध नाही|Email sign-in — abhi available nahi
Exit local demo session|स्थानीय डेमो से बाहर जाएँ|स्थानिक डेमो सत्रातून बाहेर पडा|Local demo se bahar niklein
Delete profile & local data|प्रोफ़ाइल और स्थानीय डेटा हटाएँ|प्रोफाइल व स्थानिक डेटा हटवा|Profile aur local data delete karein
Delete the stored business profile, transaction records, customer records and bill photos from this browser. Download backups first. This cannot be undone.|इस ब्राउज़र से प्रोफ़ाइल, लेनदेन, ग्राहक रिकॉर्ड और बिल फोटो हटाएँ। पहले बैकअप डाउनलोड करें। वापसी संभव नहीं।|या ब्राउझरमधून प्रोफाइल, व्यवहार, ग्राहक नोंदी व बिल फोटो हटवा. आधी बॅकअप घ्या. कृती मागे घेता येणार नाही.|Is browser se profile, transactions, customer records aur bill photos delete honge. Pehle backup download karein. Yeh undo nahi hoga.
Permanently delete local profile|स्थानीय प्रोफ़ाइल हमेशा के लिए हटाएँ|स्थानिक प्रोफाइल कायमचे हटवा|Local profile permanently delete karein
Permanently delete local profile?|स्थानीय प्रोफ़ाइल हमेशा के लिए हटाएँ?|स्थानिक प्रोफाइल कायमचे हटवायचे?|Local profile permanently delete karein?
Photos, profile and all records on this device will be removed. This is not deletion of a server account.|इस डिवाइस पर फोटो, प्रोफ़ाइल और सभी रिकॉर्ड हटेंगे। सर्वर खाता नहीं हटाया जा रहा।|या डिव्हाइसवरील फोटो, प्रोफाइल व सर्व नोंदी हटतील. सर्व्हर खाते हटवले जात नाही.|Is device ki photos, profile aur records delete honge. Server account delete nahi hoga.
Reason for leaving (required)|छोड़ने का कारण (ज़रूरी)|सोडण्याचे कारण (आवश्यक)|Chhodne ka reason (zaroori)
Choose a reason|कारण चुनें|कारण निवडा|Reason chunein
Reason is used only to confirm this local workflow; it is not transmitted or retained after deletion.|कारण केवल स्थानीय पुष्टि के लिए है; हटाने के बाद सहेजा या भेजा नहीं जाता।|कारण फक्त स्थानिक पुष्टीसाठी आहे; हटवल्यावर पाठवले किंवा ठेवले जात नाही.|Reason sirf local confirmation ke liye hai; delete hone ke baad store ya send nahi hota.
Type DELETE to confirm|पुष्टि के लिए DELETE लिखें|पुष्टीसाठी DELETE टाइप करा|Confirm karne ke liye DELETE type karein
Delete profile and files|प्रोफ़ाइल और फ़ाइलें हटाएँ|प्रोफाइल व फायली हटवा|Profile aur files delete karein
Welcome back|फिर से स्वागत है|पुन्हा स्वागत|Phir se swagat hai
Authentication is not connected. Resume your device-only sample workspace or contact support. No OTP is sent and no real account is created.|प्रमाणीकरण जुड़ा नहीं है। डिवाइस का नमूना कार्यस्थल खोलें या सहायता लें। OTP नहीं भेजा जाता और वास्तविक खाता नहीं बनता।|प्रमाणीकरण जोडलेले नाही. डिव्हाइसवरील नमुना कार्यक्षेत्र उघडा किंवा मदत घ्या. OTP पाठवला जात नाही व खरे खाते तयार होत नाही.|Authentication connected nahi hai. Local sample workspace resume karein ya support se baat karein. OTP nahi bheja jata aur real account nahi banta.
Resume local demo|स्थानीय डेमो फिर खोलें|स्थानिक डेमो पुन्हा उघडा|Local demo resume karein
Set up business profile|व्यापार प्रोफ़ाइल सेट करें|व्यवसाय प्रोफाइल सेट करा|Business profile setup karein
Save|बचत|बचत|Bachat
vs monthly|मासिक कीमत की तुलना में|मासिक किंमतीच्या तुलनेत|monthly price ke comparison mein
Preview only. Proposed first 50 founder businesses: {monthly}/month or {yearly}/year, 12-month price protection. Prices exclude applicable GST. No payments or plan enforcement in this local demo.|केवल पूर्वावलोकन। पहले 50 संस्थापक व्यापारों के लिए प्रस्ताव: {monthly}/माह या {yearly}/वर्ष, 12 माह कीमत सुरक्षा। लागू GST अलग है। डेमो में भुगतान नहीं होता।|फक्त पूर्वदृश्य. पहिल्या 50 संस्थापक व्यवसायांसाठी प्रस्ताव: {monthly}/महिना किंवा {yearly}/वर्ष, 12 महिने किंमत संरक्षण. लागू GST वेगळा. डेमोमध्ये पैसे घेतले जात नाहीत.|Sirf preview. Pehle 50 founder businesses: {monthly}/month ya {yearly}/year ka proposed offer, 12 mahine price protection. GST extra. Demo mein payment ya plan enforcement nahi hai.
This changes the local plan label only. No billing occurs.|यह केवल स्थानीय योजना नाम बदलता है। बिलिंग नहीं होती।|हे फक्त स्थानिक प्लॅनचे नाव बदलते. बिलिंग होत नाही.|Sirf local plan name badlega. Koi billing nahi hogi.
Measure the progress that matters.|ज़रूरी प्रगति मापें।|महत्त्वाची प्रगती मोजा.|Zaroori progress measure karein.
Counts of tracked customer requests|दर्ज ग्राहक माँग की संख्या|नोंदवलेल्या ग्राहक मागण्यांची संख्या|Recorded customer requests ki count
Internal indicator — not a credit rating|आंतरिक संकेतक — क्रेडिट रेटिंग नहीं|अंतर्गत निर्देशक — क्रेडिट रेटिंग नाही|Internal indicator — credit rating nahi
Score = simple average of available indicators. Stock uses current records; conversion uses selected period. Not a prediction.|स्कोर उपलब्ध संकेतकों का औसत है। स्टॉक वर्तमान रिकॉर्ड से है; बिक्री परिवर्तन चुनी अवधि से। भविष्यवाणी नहीं।|स्कोर उपलब्ध निर्देशकांची सरासरी आहे. साठा सध्याच्या नोंदींवर; रूपांतर निवडलेल्या कालावधीवर. भविष्यवाणी नाही.|Score available indicators ka average hai. Stock current records se, conversion selected period se hai. Prediction nahi.
Won / (won + lost)|बिक्री / (बिक्री + छूटी)|विक्री / (विक्री + गमावलेली)|Won / (won + lost)
Marked won by staff|स्टाफ द्वारा सफल चिह्नित|कर्मचाऱ्यांनी यशस्वी नोंदवले|Staff ne won mark kiya
Marked lost by staff|स्टाफ द्वारा छूटी चिह्नित|कर्मचाऱ्यांनी गमावलेली नोंदवली|Staff ne lost mark kiya
Above reorder point and sold in last 90 days|रीऑर्डर सीमा से ऊपर और पिछले 90 दिन में बिका|पुनर्खरेदी मर्यादेपेक्षा अधिक व मागील 90 दिवसांत विकले|Reorder point se upar aur pichhle 90 din mein bika
Shown in workspace and quotations|कार्यस्थल और कोटेशन में दिखता है|कार्यक्षेत्र व दरपत्रकात दिसते|Workspace aur quotation mein dikhega
Account|खाता|खाते|Account
Account, sign-in & profile deletion|खाता, साइन-इन और प्रोफ़ाइल हटाना|खाते, साइन-इन व प्रोफाइल हटवणे|Account, login aur profile delete karein
Local demo workspace|स्थानीय डेमो कार्यस्थल|स्थानिक डेमो कार्यक्षेत्र|Local demo workspace
Export / share business records|व्यापार रिकॉर्ड एक्सपोर्ट / शेयर करें|व्यवसाय नोंदी एक्सपोर्ट / शेअर करा|Business records export / share karein
This replaces or removes all local records and bill photos. Download backups and original photos first.|सभी स्थानीय रिकॉर्ड और बिल फोटो बदलेंगे या हटेंगे। पहले बैकअप और मूल फोटो डाउनलोड करें।|सर्व स्थानिक नोंदी व बिल फोटो बदलतील किंवा हटतील. आधी बॅकअप व मूळ फोटो डाउनलोड करा.|Saare local records aur bill photos replace ya delete honge. Pehle backup aur photos download karein.
ADMIN CONSOLE PREVIEW|एडमिन कंसोल पूर्वावलोकन|प्रशासक कन्सोल पूर्वदृश्य|ADMIN CONSOLE PREVIEW
Platform administration|प्लेटफ़ॉर्म प्रबंधन|प्लॅटफॉर्म व्यवस्थापन|Platform management
Frontend preview of future platform administration.|भविष्य के प्लेटफ़ॉर्म प्रबंधन का फ्रंटएंड पूर्वावलोकन।|भावी प्लॅटफॉर्म व्यवस्थापनाचे फ्रंटएंड पूर्वदृश्य.|Future platform management ka frontend preview.
Not authenticated. No live platform data, payments or cross-business access. Backend role checks must be implemented before this route is used publicly.|सत्यापित नहीं। लाइव डेटा, भुगतान या दूसरे व्यापार की पहुँच नहीं। सार्वजनिक उपयोग से पहले बैकएंड भूमिका जाँच ज़रूरी है।|सत्यापित नाही. लाइव्ह डेटा, पैसे किंवा इतर व्यवसायाचा प्रवेश नाही. सार्वजनिक वापरापूर्वी बॅकएंड भूमिका तपासणी आवश्यक.|Authenticated nahi hai. Live data, payment ya doosre business ka access nahi. Public use se pehle backend role checks chahiye.
Local demo business|स्थानीय डेमो व्यापार|स्थानिक डेमो व्यवसाय|Local demo business
Payments collected|प्राप्त भुगतान|जमा देयके|Payments collected
Local subscription activity (demo)|स्थानीय सदस्यता गतिविधि (डेमो)|स्थानिक सदस्यता क्रिया (डेमो)|Local subscription activity (demo)
This device only; no actual signup, renewal, or churn data.|केवल इस डिवाइस पर; वास्तविक साइनअप, नवीकरण या छोड़ने का डेटा नहीं।|फक्त या डिव्हाइसवर; खरे साइनअप, नूतनीकरण किंवा सोडण्याचा डेटा नाही.|Sirf is device par; real signup, renewal ya churn data nahi hai.
Active days (last 30)|सक्रिय दिन (पिछले 30)|सक्रिय दिवस (मागील 30)|Active days (pichhle 30)
Last local visit|अंतिम स्थानीय विज़िट|शेवटची स्थानिक भेट|Last local visit
Retention / renewal|ग्राहक बने रहना / नवीकरण|ग्राहक टिकवणे / नूतनीकरण|Retention / renewal
Backend required — no fake metrics|बैकएंड ज़रूरी — नकली आँकड़े नहीं|बॅकएंड आवश्यक — खोटे आकडे नाहीत|Backend chahiye — fake metrics nahi
Demo business|डेमो व्यापार|डेमो व्यवसाय|Demo business
Owner|मालिक|मालक|Owner
Location|स्थान|ठिकाण|Location
Plan|योजना|प्लॅन|Plan
Backend integration status|बैकएंड जोड़ने की स्थिति|बॅकएंड जोडणी स्थिती|Backend integration status
Not connected — backend phase|जुड़ा नहीं — बैकएंड चरण|जोडलेले नाही — बॅकएंड टप्पा|Connected nahi — backend phase
HELP CENTRE|सहायता केंद्र|मदत केंद्र|HELP CENTRE
Make the most of your business workspace.|अपने व्यापार कार्यस्थल का पूरा लाभ लें।|तुमच्या व्यवसाय कार्यक्षेत्राचा पूर्ण लाभ घ्या.|Apne business workspace ka poora fayda lein.
Frequently asked questions|अक्सर पूछे जाने वाले प्रश्न|वारंवार विचारले जाणारे प्रश्न|Aksar poochhe jane wale sawal
Visit public website|वेबसाइट पर जाएँ|वेबसाइटला भेट द्या|Public website dekhein
Features|सुविधाएँ|वैशिष्ट्ये|Features
Pricing|कीमत|किंमत|Pricing
Support|सहायता|मदत|Support
Get started|शुरू करें|सुरू करा|Shuru karein
BUILT FOR INDIA'S SMALL BUSINESSES|भारत के छोटे व्यापारों के लिए|भारताच्या छोट्या व्यवसायांसाठी|INDIA KE SMALL BUSINESSES KE LIYE
Make your shop|अपनी दुकान को|आपले दुकान|Apni dukaan ko
smarter.|स्मार्ट बनाएँ।|स्मार्ट करा.|smart banao.
Manage billing, purchases, udhari, stock and customer follow-ups. See growth opportunities and record measurable business benefits in one workspace.|बिलिंग, खरीद, उधारी, स्टॉक और ग्राहक फ़ॉलो-अप संभालें। एक जगह व्यापार बढ़ाने के अवसर और वास्तविक लाभ दर्ज करें।|बिलिंग, खरेदी, उधारी, साठा व ग्राहक पाठपुरावा सांभाळा. एका ठिकाणी वाढीच्या संधी व प्रत्यक्ष लाभ नोंदवा.|Billing, kharidi, udhari, stock aur customer follow-ups sambhalein. Ek hi jagah growth ke mauke dekhein aur asli fayde record karein.
Explore live demo|लाइव डेमो देखें|लाइव्ह डेमो पहा|Live demo dekhein
No payment for demo|डेमो के लिए भुगतान नहीं|डेमोसाठी पैसे नाहीत|Demo ke liye payment nahi
Works on mobile & desktop|मोबाइल और डेस्कटॉप पर चलता है|मोबाइल व डेस्कटॉपवर चालते|Mobile aur desktop par chalega
BUSINESS OVERVIEW|व्यापार का सारांश|व्यवसाय आढावा|BUSINESS OVERVIEW
Growth dashboard|वृद्धि डैशबोर्ड|वाढ डॅशबोर्ड|Growth dashboard
On track|सही दिशा में|योग्य दिशेने|Sahi direction mein
Converted value|बदली हुई बिक्री का मूल्य|रूपांतरित विक्रीचे मूल्य|Converted sales value
Mon|सोम|सोम|Mon
Wed|बुध|बुध|Wed
Fri|शुक्र|शुक्र|Fri
Sun|रवि|रवि|Sun
Opportunity found|मौका मिला|संधी मिळाली|Naya mauka mila
Review products requested this week.|इस सप्ताह माँगे गए उत्पाद देखें।|या आठवड्यात मागितलेली उत्पादने पहा.|Is hafte customers ne jo products maange, dekhein.
Illustrative workspace preview|उदाहरण कार्यस्थल पूर्वावलोकन|उदाहरण कार्यक्षेत्र पूर्वदृश्य|Sample workspace preview
SMARTER BUSINESS, SIMPLER TOOLS|स्मार्ट व्यापार, आसान उपकरण|स्मार्ट व्यवसाय, सोपी साधने|SMART BUSINESS, AASAAN TOOLS
Everything you need to grow|बढ़ने के लिए ज़रूरी सब कुछ|वाढीसाठी आवश्यक सर्व काही|Business badhane ke liye sab kuch
One practical toolkit designed for local shopkeepers and the next generation of business owners.|स्थानीय दुकानदारों और नई पीढ़ी के व्यापार मालिकों के लिए उपयोगी उपकरण।|स्थानिक दुकानदार व नव्या पिढीतील व्यवसाय मालकांसाठी उपयुक्त साधने.|Local dukaandaar aur nayi generation ke business owners ke liye ek practical toolkit.
HONEST & AFFORDABLE|ईमानदार और किफ़ायती|प्रामाणिक व परवडणारे|SACHCHI AUR AFFORDABLE PRICING
Grow at your own pace|अपनी गति से बढ़ें|तुमच्या गतीने वाढा|Apni speed se business badhayein
Proposed packages. First 50 Founder Growth members at {monthly}/month or {yearly}/year, with 12-month price protection. Sample-data demo only; no payment or membership claim.|प्रस्तावित पैकेज। पहले 50 Founder Growth सदस्य {monthly}/माह या {yearly}/वर्ष पर, 12 माह कीमत सुरक्षा। केवल नमूना डेटा डेमो; भुगतान या सदस्यता दावा नहीं।|प्रस्तावित पॅकेज. पहिले 50 Founder Growth सदस्य {monthly}/महिना किंवा {yearly}/वर्ष, 12 महिने किंमत संरक्षण. फक्त नमुना डेटा डेमो; पैसे किंवा सदस्यत्वाचा दावा नाही.|Proposed packages. Pehle 50 Founder Growth members ke liye {monthly}/month ya {yearly}/year, 12 mahine price protection. Sample-data demo; payment ya membership claim nahi.
See how DukaanMitra AI can help your business.|देखें DukaanMitra AI आपके व्यापार में कैसे मदद कर सकता है।|DukaanMitra AI तुमच्या व्यवसायाला कशी मदत करू शकते ते पहा.|Dekhein DukaanMitra AI aapke business ki kaise help kar sakta hai.
Open business workspace|व्यापार कार्यस्थल खोलें|व्यवसाय कार्यक्षेत्र उघडा|Business workspace kholein
DukaanMitra AI. Frontend demonstration.|DukaanMitra AI. फ्रंटएंड प्रदर्शन।|DukaanMitra AI. फ्रंटएंड प्रात्यक्षिक.|DukaanMitra AI. Frontend demo.
Privacy|गोपनीयता|गोपनीयता|Privacy
Terms|शर्तें|अटी|Terms
Help|मदद|मदत|Help
ONE STEP TOWARDS GROWTH|विकास की ओर एक कदम|वाढीकडे एक पाऊल|GROWTH KI TARAF EK KADAM
Your family business.|आपका पारिवारिक व्यापार।|तुमचा कौटुंबिक व्यवसाय.|Aapka family business.
Your digital future.|आपका डिजिटल भविष्य।|तुमचे डिजिटल भविष्य.|Aapka digital future.
Try the DukaanMitra AI workspace with a sample business or customize the demo for your own.|नमूना व्यापार से DukaanMitra AI आज़माएँ या अपना डेमो सेट करें।|नमुना व्यवसायासह DukaanMitra AI वापरून पहा किंवा स्वतःचा डेमो सेट करा.|Sample business se DukaanMitra AI try karein ya apna demo setup karein.
No payment or API keys needed|भुगतान या API कुंजी की आवश्यकता नहीं|पैसे किंवा API की आवश्यक नाही|Payment ya API keys ki zaroorat nahi
Explore all dashboard features|डैशबोर्ड की सभी सुविधाएँ देखें|डॅशबोर्डची सर्व वैशिष्ट्ये पहा|Dashboard ke saare features dekhein
Local demo data only|केवल स्थानीय डेमो डेटा|फक्त स्थानिक डेमो डेटा|Sirf local demo data
← Back to website|← वेबसाइट पर वापस|← वेबसाइटवर परत|← Website par wapas
Set up your demo|अपना डेमो सेट करें|तुमचा डेमो सेट करा|Apna demo setup karein
No real account is created until the backend is connected.|बैकएंड जुड़ने तक वास्तविक खाता नहीं बनता।|बॅकएंड जोडल्याशिवाय खरे खाते तयार होत नाही.|Backend connect hone tak real account nahi banega.
Referral code:|रेफरल कोड:|रेफरल कोड:|Referral code:
— demo only.|— केवल डेमो।|— फक्त डेमो.|— sirf demo.
Your name|आपका नाम|तुमचे नाव|Aapka naam
e.g. Rajat|जैसे राजत|उदा. रजत|Jaise Rajat
e.g. Mitra Footwear|जैसे मित्र फुटवियर|उदा. मित्र फुटवेअर|Jaise Mitra Footwear
Continue to dashboard|डैशबोर्ड पर जाएँ|डॅशबोर्डवर जा|Dashboard par jayein
Skip — explore sample business|छोड़ें — नमूना व्यापार देखें|वगळा — नमुना व्यवसाय पहा|Skip karein — sample business dekhein
This is a frontend prototype, not a finalized production legal policy.|यह फ्रंटएंड प्रोटोटाइप है, अंतिम कानूनी नीति नहीं।|हा फ्रंटएंड प्रोटोटाइप आहे, अंतिम कायदेशीर धोरण नाही.|Yeh frontend prototype hai, final legal policy nahi.
Demo records are saved in local browser storage. No remote backend or AI service is connected. Avoid entering real personal or confidential business data.|डेमो रिकॉर्ड स्थानीय ब्राउज़र में हैं। रिमोट बैकएंड या AI सेवा जुड़ी नहीं है। वास्तविक निजी या गोपनीय जानकारी न भरें।|डेमो नोंदी स्थानिक ब्राउझरमध्ये आहेत. रिमोट बॅकएंड किंवा AI सेवा जोडलेली नाही. खरी वैयक्तिक किंवा गोपनीय माहिती भरू नका.|Demo records local browser mein hain. Remote backend ya AI service connected nahi hai. Real private ya confidential business data mat bharein.
You can export or clear local records in Settings. Browser storage may be cleared by the browser or user.|सेटिंग्स में स्थानीय रिकॉर्ड एक्सपोर्ट या साफ़ कर सकते हैं। ब्राउज़र या उपयोगकर्ता स्टोरेज मिटा सकते हैं।|सेटिंग्जमध्ये स्थानिक नोंदी एक्सपोर्ट किंवा साफ करू शकता. ब्राउझर किंवा वापरकर्ता स्टोरेज हटवू शकतो.|Settings se local records export ya clear kar sakte hain. Browser ya user storage clear kar sakta hai.
All packages and functionality are for demonstration. No subscription billing or contract is created. Reports are estimates based entirely on entered records.|सभी पैकेज और सुविधाएँ प्रदर्शन के लिए हैं। सदस्यता बिलिंग या अनुबंध नहीं बनता। रिपोर्ट दर्ज रिकॉर्ड का अनुमान है।|सर्व पॅकेज व सुविधा प्रात्यक्षिकासाठी आहेत. सदस्यता बिलिंग किंवा करार तयार होत नाही. अहवाल भरलेल्या नोंदींवर आधारित अंदाज आहेत.|Saare packages aur features demo ke liye hain. Subscription billing ya contract nahi banta. Reports entered records par based estimates hain.
Review final terms, privacy and cancellation policies with qualified advisers before production launch.|लॉन्च से पहले योग्य सलाहकारों से शर्तें, गोपनीयता और रद्दीकरण नीतियाँ जाँचें।|लाँचपूर्वी पात्र सल्लागारांकडून अटी, गोपनीयता व रद्द धोरण तपासून घ्या.|Launch se pehle qualified advisers se terms, privacy aur cancellation policies review karayein.
Back to website|वेबसाइट पर वापस|वेबसाइटवर परत|Website par wapas
Change|बदलें|बदला|Badlein
Matching parties|मिलती पार्टियाँ|जुळणाऱ्या पार्ट्या|Matching parties
Walk-in / new party|नया / आया ग्राहक|नवीन / आलेला ग्राहक|Walk-in / nayi party
No matching names|कोई मिलता नाम नहीं|जुळणारी नावे नाहीत|Koi matching naam nahi
Search existing party|मौजूदा पार्टी खोजें|सध्याची पार्टी शोधा|Existing party khojein
Build relationships and bring customers back.|रिश्ते बनाएँ और ग्राहकों को वापस लाएँ।|संबंध वाढवा आणि ग्राहकांना परत आणा.|Rishte banayein aur customers ko wapas laayein.
Customer purchase history and contact consent|ग्राहक खरीद इतिहास और संपर्क अनुमति|ग्राहक खरेदी इतिहास व संपर्क संमती|Customer purchase history aur contact permission
Customer consented to business communications.|ग्राहक ने व्यापार संदेशों की अनुमति दी।|ग्राहकाने व्यवसाय संपर्कास संमती दिली.|Customer ne business communication ki permission di hai.
Create professional estimates and track their progress.|प्रोफेशनल कोटेशन बनाएँ और प्रगति देखें।|व्यावसायिक दरपत्रके तयार करा आणि प्रगती पहा.|Professional quotation banayein aur progress track karein.
Download or share PDF, Excel, Word and CSV files|PDF, Excel, Word और CSV डाउनलोड या शेयर करें|PDF, Excel, Word आणि CSV डाउनलोड किंवा शेअर करा|PDF, Excel, Word aur CSV download ya share karein
This is an estimate, not a tax invoice.|यह अनुमान है, टैक्स बिल नहीं।|हा अंदाज आहे, कर बिल नाही.|Yeh estimate hai, tax invoice nahi.
Product / service|उत्पाद / सेवा|उत्पादन / सेवा|Product / service
Business logo|व्यापार लोगो|व्यवसाय लोगो|Business logo
QUOTATION|कोटेशन|दरपत्रक|QUOTATION
Prepared for:|इसके लिए बनाया:|यांच्यासाठी तयार:|Inke liye:
Valid until:|तक वैध:|पर्यंत वैध:|Valid kab tak:
Item|वस्तु|वस्तू|Item
Rate|दर|दर|Rate
Estimate only. Not a tax invoice.|केवल अनुमान। टैक्स बिल नहीं।|फक्त अंदाज. कर बिल नाही.|Sirf estimate. Tax invoice nahi.
Download / share file|फ़ाइल डाउनलोड / शेयर करें|फाइल डाउनलोड / शेअर करा|File download / share karein
See where your capital is tied up and what needs attention.|देखें पूँजी कहाँ फँसी है और कहाँ ध्यान देना है।|भांडवल कुठे अडकले आहे व कुठे लक्ष द्यायचे ते पहा.|Dekhein paisa kahan atka hai aur kahan dhyan dena hai.
Stock cost and last sold date are entered by you.|स्टॉक लागत और अंतिम बिक्री तारीख आप भरते हैं।|साठ्याची किंमत व शेवटची विक्री तारीख तुम्ही भरता.|Stock cost aur last sold date aap khud bharein.
Expiry:|समाप्ति:|कालबाह्यता:|Expiry:
Low-stock and aged-stock flags are rules, not automatic purchase recommendations. Verify physical inventory before ordering.|कम और पुराने स्टॉक के संकेत नियम हैं, स्वतः खरीद सलाह नहीं। ऑर्डर से पहले असली स्टॉक जाँचें।|कमी व जुन्या साठ्याचे संकेत नियम आहेत, स्वयंचलित खरेदी सूचना नाहीत. ऑर्डरपूर्वी प्रत्यक्ष साठा तपासा.|Low-stock aur old-stock flags rules hain, automatic purchase advice nahi. Order se pehle actual stock check karein.
Import stock from CSV|CSV से स्टॉक आयात करें|CSV मधून साठा आयात करा|CSV se stock import karein
Simple comma-separated CSV without embedded commas or quotes.|साधारण CSV, अंदर अतिरिक्त कॉमा या उद्धरण नहीं।|साधी CSV, आत अतिरिक्त स्वल्पविराम किंवा अवतरण नाही.|Simple CSV use karein, extra commas ya quotes nahi.
Required header: name,category,qty,cost,lastSold,reorder|ज़रूरी हेडर: name,category,qty,cost,lastSold,reorder|आवश्यक हेडर: name,category,qty,cost,lastSold,reorder|Zaroori header: name,category,qty,cost,lastSold,reorder
Upload CSV|CSV अपलोड करें|CSV अपलोड करा|CSV upload karein
Import products|उत्पाद आयात करें|उत्पादने आयात करा|Products import karein
Preserve your family’s experience for the next generation.|परिवार का अनुभव अगली पीढ़ी के लिए सहेजें।|कुटुंबाचा अनुभव पुढील पिढीसाठी जतन करा.|Family ka experience agli generation ke liye save karein.
YOUR PRIVATE BUSINESS LIBRARY|आपकी निजी व्यापार लाइब्रेरी|तुमची खासगी व्यवसाय लायब्ररी|AAPKI PRIVATE BUSINESS LIBRARY
Years of wisdom.|सालों का अनुभव।|वर्षांचा अनुभव.|Saalon ka experience.
Ready for tomorrow.|कल के लिए तैयार।|उद्यासाठी तयार.|Kal ke liye ready.
Document supplier terms, shop routines and lessons in one organized workspace.|सप्लायर शर्तें, दुकान के काम और सीख एक जगह लिखें।|पुरवठादार अटी, दुकानाची कामे व शिकवण एका ठिकाणी नोंदवा.|Supplier terms, shop routines aur seekh ek jagah record karein.
Knowledge category|ज्ञान श्रेणी|माहिती प्रकार|Knowledge category
Updated|अपडेट किया|अद्ययावत|Updated
Private AI search is planned for the backend phase. This version stores and searches your notes locally in this browser.|निजी AI खोज बैकएंड चरण में प्रस्तावित है। यह संस्करण नोट्स स्थानीय ब्राउज़र में रखता और खोजता है।|खाजगी AI शोध बॅकएंड टप्प्यात नियोजित आहे. या आवृत्तीत नोट्स स्थानिक ब्राउझरमध्ये जतन व शोधल्या जातात.|Private AI search backend phase mein planned hai. Is version mein notes browser par locally save aur search hote hain.
Create and share your actual designed visiting card, including business logo and contact QR.|अपना लोगो और संपर्क QR वाला असली डिज़ाइन किया विज़िटिंग कार्ड बनाएँ और शेयर करें।|व्यवसाय लोगो व संपर्क QR असलेले डिझाइन केलेले व्हिजिटिंग कार्ड तयार व शेअर करा.|Apne logo aur contact QR wala actual designed visiting card banayein aur share karein.
Designed business visiting card with contact QR|संपर्क QR वाला व्यापार विज़िटिंग कार्ड|संपर्क QR असलेले व्यवसाय व्हिजिटिंग कार्ड|Contact QR wala business visiting card
Preparing your business visiting card…|आपका विज़िटिंग कार्ड तैयार हो रहा है…|तुमचे व्हिजिटिंग कार्ड तयार होत आहे…|Aapka visiting card ready ho raha hai…
Download card PDF|कार्ड PDF डाउनलोड करें|कार्ड PDF डाउनलोड करा|Card PDF download karein
Print card|कार्ड प्रिंट करें|कार्ड प्रिंट करा|Card print karein
WhatsApp card|WhatsApp पर कार्ड|WhatsApp वर कार्ड|WhatsApp par card
Email card|ईमेल से कार्ड|ईमेलने कार्ड|Email se card
Share card file|कार्ड फ़ाइल शेयर करें|कार्ड फाइल शेअर करा|Card file share karein
The entire PNG card, including QR code and logo, is shared as a file. Native sharing depends on your device and installed apps. The contact-only vCard is a separate download.|QR और लोगो सहित पूरा PNG कार्ड फ़ाइल के रूप में शेयर होता है। सीधा शेयर डिवाइस और ऐप पर निर्भर है। केवल संपर्क vCard अलग डाउनलोड है।|QR व लोगोसह पूर्ण PNG कार्ड फाइल म्हणून शेअर होते. थेट शेअर डिव्हाइस व अ‍ॅपवर अवलंबून आहे. संपर्काचा vCard वेगळा डाउनलोड आहे.|QR aur logo wala poora PNG card file ki tarah share hota hai. Direct share device aur apps par depend karta hai. Contact-only vCard alag download hai.
Card to attach|जोड़ने का कार्ड|जोडण्याचे कार्ड|Attach karne wala card
Choose|चुनें|निवडा|Chunein
in the device share sheet. Your card image is the attachment, not plain text.|डिवाइस के शेयर विकल्प में। कार्ड फोटो अटैचमेंट है, साधारण टेक्स्ट नहीं।|डिव्हाइसच्या शेअर पर्यायात. कार्ड फोटो अटॅचमेंट आहे, साधा मजकूर नाही.|device ke share menu mein. Card image attachment hai, plain text nahi.
Share actual card file|असली कार्ड फ़ाइल शेयर करें|खरी कार्ड फाइल शेअर करा|Actual card file share karein
Download card to attach manually|खुद जोड़ने के लिए कार्ड डाउनलोड करें|स्वतः जोडण्यासाठी कार्ड डाउनलोड करा|Manually attach karne ke liye card download karein
Open email draft (attach downloaded card)|ईमेल ड्राफ्ट खोलें (डाउनलोड कार्ड जोड़ें)|ईमेल ड्राफ्ट उघडा (डाउनलोड कार्ड जोडा)|Email draft kholein (downloaded card attach karein)
Open WhatsApp (attach downloaded card)|WhatsApp खोलें (डाउनलोड कार्ड जोड़ें)|WhatsApp उघडा (डाउनलोड कार्ड जोडा)|WhatsApp kholein (downloaded card attach karein)
Browsers cannot attach a local file directly through a mailto or WhatsApp URL.|ब्राउज़र mailto या WhatsApp लिंक से स्थानीय फ़ाइल सीधे नहीं जोड़ सकते।|ब्राउझर mailto किंवा WhatsApp लिंकमधून स्थानिक फाइल थेट जोडू शकत नाहीत.|Browser mailto ya WhatsApp link se local file directly attach nahi kar sakta.
Referral link|रेफरल लिंक|रेफरल लिंक|Referral link
Original bill no.:|असली बिल क्रमांक:|मूळ बिल क्रमांक:|Original bill no.:
Customer / party signature|ग्राहक / पार्टी के हस्ताक्षर|ग्राहक / पार्टीची स्वाक्षरी|Customer / party signature
Authorized business signature|अधिकृत व्यापार हस्ताक्षर|अधिकृत व्यवसाय स्वाक्षरी|Authorized business signature
Search party or reference|पार्टी या संदर्भ खोजें|पार्टी किंवा संदर्भ शोधा|Party ya reference khojein
Smart billing|स्मार्ट बिलिंग|स्मार्ट बिलिंग|Smart billing
Record sales, purchase and payments with connected stock.|स्टॉक से जुड़ी बिक्री, खरीद और भुगतान दर्ज करें।|साठ्याशी जोडलेली विक्री, खरेदी व देयके नोंदवा.|Stock ke saath sales, kharidi aur payments record karein.
See daily priorities derived from your business records.|व्यापार रिकॉर्ड से रोज़ के ज़रूरी काम देखें।|व्यवसाय नोंदींवरून रोजची महत्त्वाची कामे पहा.|Business records se roz ke zaroori kaam dekhein.
Measure owner-verified savings and incremental profit.|मालिक द्वारा सत्यापित बचत और अतिरिक्त लाभ मापें।|मालकाने पडताळलेली बचत व अतिरिक्त नफा मोजा.|Owner-verified bachat aur extra profit measure karein.
Understand missed sales and what customers are really asking for.|छूटी बिक्री और ग्राहकों की असली माँग समझें।|गमावलेली विक्री व ग्राहकांची खरी मागणी समजा.|Chhooti sales aur customers ki asli demand samjhein.
Create estimates and turn more customer enquiries into sales.|कोटेशन बनाएँ और अधिक पूछताछ को बिक्री में बदलें।|दरपत्रके तयार करा व अधिक चौकशा विक्रीत बदला.|Quotations banayein aur enquiries ko sales mein badlein.
Keep track of customers and reconnect at the right time.|ग्राहकों का रिकॉर्ड रखें और सही समय पर संपर्क करें।|ग्राहकांची नोंद ठेवा व योग्य वेळी संपर्क करा.|Customer records rakhein aur sahi time par reconnect karein.
Identify aging stock and products that need restocking.|पुराना स्टॉक और दोबारा खरीदने योग्य उत्पाद पहचानें।|जुना साठा व पुन्हा खरेदी करायची उत्पादने ओळखा.|Purana stock aur refill wale products identify karein.
Preserve years of family business knowledge and experience.|पारिवारिक व्यापार का वर्षों का ज्ञान और अनुभव बचाएँ।|कौटुंबिक व्यवसायाचे वर्षांचे ज्ञान व अनुभव जतन करा.|Family business ka saalon ka knowledge aur experience save karein.
Make informed decisions with simple, transparent reports.|आसान और स्पष्ट रिपोर्ट से सही फैसले लें।|सोपी व पारदर्शक अहवाल वापरून योग्य निर्णय घ्या.|Simple aur clear reports se sahi decisions lein.
How do I record a missed sale?|छूटी बिक्री कैसे दर्ज करूँ?|गमावलेली विक्री कशी नोंदवू?|Chhooti sale kaise record karun?
Open Enquiries, click Add enquiry, enter the product, estimated value, and reason, then choose Lost if the customer did not purchase.|पूछताछ खोलें, नई पूछताछ जोड़ें, उत्पाद, अनुमानित रकम और कारण लिखें। खरीद नहीं हुई तो Lost चुनें।|चौकशी उघडा, नवीन चौकशी जोडा, उत्पादन, अंदाजित रक्कम व कारण लिहा. खरेदी झाली नाही तर Lost निवडा.|Enquiries kholein, Add enquiry dabayein, product, estimated value aur reason bharein. Customer ne kharida nahi to Lost chunein.
Can I install this website as an app?|क्या वेबसाइट को ऐप की तरह इंस्टॉल कर सकता हूँ?|ही वेबसाइट अ‍ॅपसारखी इंस्टॉल करू शकतो का?|Website ko app ki tarah install kar sakta hoon?
Use Install app in the sidebar or browser menu. On iPhone, open the site in Safari, tap Share and Add to Home Screen. Installation support varies by browser.|साइडबार या ब्राउज़र में ऐप इंस्टॉल चुनें। iPhone में Safari खोलें, Share और Add to Home Screen दबाएँ। समर्थन ब्राउज़र पर निर्भर है।|साइडबार किंवा ब्राउझरमध्ये अ‍ॅप इंस्टॉल निवडा. iPhone वर Safari उघडा, Share व Add to Home Screen दाबा. समर्थन ब्राउझरवर अवलंबून आहे.|Sidebar ya browser menu se Install app chunein. iPhone par Safari mein Share aur Add to Home Screen dabayein. Support browser par depend karta hai.
Does the demo work offline?|क्या डेमो ऑफ़लाइन चलता है?|डेमो ऑफलाइन चालतो का?|Demo offline chalega?
The production PWA caches its app shell after the first successful online visit. Local records stay in your browser. Server sync is not yet available.|पहली ऑनलाइन विज़िट के बाद PWA का ऐप भाग कैश होता है। स्थानीय रिकॉर्ड ब्राउज़र में रहते हैं। सर्वर सिंक नहीं है।|पहिल्या ऑनलाइन भेटीनंतर PWA अ‍ॅपचा भाग कॅश होतो. स्थानिक नोंदी ब्राउझरमध्ये राहतात. सर्व्हर सिंक नाही.|Pehli online visit ke baad PWA app shell cache hota hai. Local records browser mein rehte hain. Server sync abhi nahi hai.
Can I use real customer information?|क्या असली ग्राहक जानकारी उपयोग करूँ?|खरी ग्राहक माहिती वापरू शकतो का?|Real customer information use kar sakta hoon?
Not yet. This is a local frontend demo without production authorization. Use fictional data until the secure backend is connected.|अभी नहीं। यह स्थानीय डेमो है, प्रोडक्शन प्राधिकरण नहीं है। सुरक्षित बैकएंड तक काल्पनिक डेटा उपयोग करें।|अद्याप नाही. हा स्थानिक डेमो आहे, प्रोडक्शन अधिकार नाही. सुरक्षित बॅकएंडपर्यंत काल्पनिक डेटा वापरा.|Abhi nahi. Yeh local demo hai, production authorization nahi. Secure backend tak sample data use karein.
Can I pay for a subscription?|क्या सदस्यता का भुगतान कर सकता हूँ?|सदस्यतेचे पैसे भरू शकतो का?|Subscription ka payment kar sakta hoon?
The pricing and plan selection screens are demonstrations only; payments are planned for the backend phase.|कीमत और योजना स्क्रीन केवल डेमो हैं; भुगतान बैकएंड चरण में आएगा।|किंमत व प्लॅन निवड स्क्रीन फक्त डेमो आहेत; देयके बॅकएंड टप्प्यात नियोजित आहेत.|Pricing aur plan screens sirf demo hain; payments backend phase mein aayenge.
Your shop. Your digital future.|आपकी दुकान। आपका डिजिटल भविष्य।|तुमचे दुकान. तुमचे डिजिटल भविष्य.|Apni dukaan, apna digital future.
One workspace for your everyday business and growth. Made for local shopkeepers.|रोज़ के व्यापार और विकास के लिए एक जगह। स्थानीय दुकानदारों के लिए बनाया गया।|दैनंदिन व्यवसाय व वाढीसाठी एक जागा. स्थानिक दुकानदारांसाठी बनवले.|Roz ka business aur growth ek hi jagah. Local dukaandaar ke liye banaya gaya hai.
Billing made simple|बिलिंग हुई आसान|बिलिंग झाली सोपी|Billing ab aasaan.
Record sales, purchases and original bill photos. Enter correct details, calculate totals, and share real files.|बिक्री, खरीद और असली बिल फोटो दर्ज करें। सही जानकारी भरें, कुल रकम निकालें और फ़ाइल शेयर करें।|विक्री, खरेदी व मूळ बिल फोटो नोंदवा. अचूक माहिती भरा, एकूण रक्कम मोजा व फाइल शेअर करा.|Sales, kharidi aur bill photos save karein. Sahi details bharein, total nikalein aur asli file share karein.
Never lose track of what is owed|उधारी का हिसाब न भूलें|उधारीचा हिशोब विसरू नका|Udhari ka hisaab kabhi na bhoolen.
Manage customer udhari and supplier dues. Record payments and follow up when needed.|ग्राहक उधारी और सप्लायर बाकी रकम संभालें। भुगतान दर्ज करें और समय पर फ़ॉलो-अप करें।|ग्राहक उधारी व पुरवठादार बाकी सांभाळा. देयके नोंदवा व वेळेवर पाठपुरावा करा.|Customer ki udhari aur supplier ka pending paisa sambhalein. Payments record karein aur time par follow-up karein.
Grow with your customers|ग्राहकों के साथ बढ़ें|ग्राहकांसोबत वाढा|Customers ke saath business badhayein.
Find missed sales opportunities, track repeat customers and reconnect with customers who have not visited.|छूटी बिक्री पहचानें, दोबारा आने वाले ग्राहक दर्ज करें और पुराने ग्राहकों से दोबारा संपर्क करें।|गमावलेल्या विक्रीच्या संधी ओळखा, पुन्हा येणारे ग्राहक नोंदवा व जुन्या ग्राहकांशी संपर्क करा.|Chhooti sales ka pata lagayein, repeat customers track karein aur purane customers se phir baat karein.
Make smarter stock decisions|स्टॉक के सही फैसले लें|साठ्याचे योग्य निर्णय घ्या|Stock ka smart faisla lein.
See low-stock alerts, expiry dates and supplier price comparisons. Plan replenishment from recorded demand.|कम स्टॉक, समाप्ति तारीख और सप्लायर कीमत देखें। दर्ज माँग से नई खरीद योजना बनाएँ।|कमी साठा, कालबाह्यता व पुरवठादार किंमत पहा. नोंदवलेल्या मागणीवरून पुनर्खरेदीचे नियोजन करा.|Low-stock alerts, expiry aur supplier price comparison dekhein. Asli demand ke hisaab se stock mangayein.
Know the value of your progress|अपनी प्रगति का मूल्य जानें|तुमच्या प्रगतीचे मूल्य जाणून घ्या|Apne business ki progress dekhein.
Daily action centre, business reports and a monthly impact report help you see improvements you have actually recorded.|रोज़ का कार्य केंद्र, व्यापार रिपोर्ट और मासिक लाभ रिपोर्ट दर्ज सुधार दिखाते हैं।|दररोजचे कृती केंद्र, व्यवसाय अहवाल व मासिक लाभ अहवाल प्रत्यक्ष नोंदवलेली सुधारणा दाखवतात.|Daily Action Centre, business reports aur Monthly Impact Report se recorded improvement samjhein.
Hinglish|हिंग्लिश|हिंग्लिश|Hinglish
No profile yet|अभी प्रोफ़ाइल नहीं|अद्याप प्रोफाइल नाही|Abhi profile nahi
Not using the app|ऐप उपयोग नहीं करते|अ‍ॅप वापरत नाही|App use nahi kar rahe
Too expensive|बहुत महँगा|खूप महाग|Zyada mehenga
Missing features|सुविधाएँ कम|वैशिष्ट्ये कमी|Features kam hain
Privacy concerns|गोपनीयता चिंता|गोपनीयतेची चिंता|Privacy ki chinta
Prefer not to say|नहीं बताना चाहते|सांगायचे नाही|Batana nahi chahte
Footwear|जूते-चप्पल|पादत्राणे|Footwear
Clothing|कपड़े|कपडे|Kapde
Hardware|हार्डवेयर|हार्डवेअर|Hardware
Electrical|इलेक्ट्रिकल|इलेक्ट्रिकल|Electrical
Mobile & electronics|मोबाइल और इलेक्ट्रॉनिक्स|मोबाइल व इलेक्ट्रॉनिक्स|Mobile & electronics
Furniture|फर्नीचर|फर्निचर|Furniture
Kirana|किराना|किराणा|Kirana
Agro|कृषि|कृषी|Agro
Food & beverage|खाद्य और पेय|खाद्य व पेय|Food & beverage
Services|सेवाएँ|सेवा|Services
Awaiting manual entry|मैन्युअल एंट्री बाकी|मॅन्युअल नोंद बाकी|Manual entry baaki hai
View|देखें|पहा|Dekhein
Enter details|जानकारी भरें|माहिती भरा|Details bharein
Record lost enquiries to identify your biggest growth opportunities.|विकास के अवसर पहचानने के लिए छूटी पूछताछ दर्ज करें।|वाढीच्या संधी ओळखण्यासाठी गमावलेल्या चौकशा नोंदवा.|Growth ke mauke pehchanne ke liye chhooti enquiries record karein.
your email app|आपका ईमेल ऐप|तुमचे ईमेल अ‍ॅप|aapka email app
Bill photo archive & manual entry|बिल फोटो संग्रह और मैन्युअल एंट्री|बिल फोटो संग्रह व मॅन्युअल नोंद|Bill photo archive aur manual entry
Opening balance|शुरुआती शेष|सुरुवातीची शिल्लक|Opening balance
Payment received|भुगतान प्राप्त|देयक प्राप्त|Payment mila
Payment sent|भुगतान भेजा गया|देयक पाठवले|Payment bheja
Open Gmail|Gmail खोलें|Gmail उघडा|Gmail kholein
Open email app|ईमेल ऐप खोलें|ईमेल अ‍ॅप उघडा|Email app kholein
Copy email address|ईमेल पता कॉपी करें|ईमेल पत्ता कॉपी करा|Email address copy karein
Email address copied|ईमेल पता कॉपी हो गया|ईमेल पत्ता कॉपी झाला|Email address copy ho gaya
Could not copy. Select the email address above and copy it manually.|कॉपी नहीं हुआ। ऊपर दिया ईमेल पता चुनकर कॉपी करें।|कॉपी करता आले नाही. वरील ईमेल पत्ता निवडून कॉपी करा.|Copy nahi hua. Upar diya email address select karke copy karein.
Gmail opens a draft in your browser. You can also use your email app or copy the address.|Gmail आपके ब्राउज़र में ड्राफ़्ट खोलता है। अपना ईमेल ऐप भी खोल सकते हैं या पता कॉपी कर सकते हैं।|Gmail ब्राउझरमध्ये मसुदा उघडते. ईमेल अ‍ॅप वापरा किंवा पत्ता कॉपी करा.|Gmail browser mein draft kholta hai. Email app bhi use kar sakte hain ya address copy karein.
Billing|बिलिंग|बिलिंग|Billing
Workspace mode|कार्य मोड|कार्य पद्धत|Workspace mode
Simple mode|आसान मोड|सोपा मोड|Simple mode
Advanced mode|विस्तृत मोड|प्रगत मोड|Advanced mode
Switch to Advanced mode|विस्तृत मोड खोलें|प्रगत मोड उघडा|Advanced mode kholein
Switch to Simple mode|आसान मोड खोलें|सोपा मोड उघडा|Simple mode kholein
Show all tools|सभी टूल देखें|सर्व साधने पहा|Saare tools dekhein
Show fewer tools|कम टूल देखें|कमी साधने पहा|Kam tools dekhein
Business history|व्यापार का रिकॉर्ड|व्यवसायाचा इतिहास|Business history
What would you like to do?|आप क्या करना चाहेंगे?|तुम्हाला काय करायचे आहे?|Aap kya karna chahte hain?
Record a sale|बिक्री दर्ज करें|विक्री नोंदवा|Sale record karein
Record a purchase|खरीद दर्ज करें|खरेदी नोंदवा|Purchase record karein
Record or collect payments|भुगतान दर्ज करें या लें|देयक नोंदवा किंवा वसूल करा|Payment record ya collect karein
Check or update stock|स्टॉक देखें या बदलें|स्टॉक पहा किंवा बदला|Stock dekhein ya update karein
Find customer details|ग्राहक की जानकारी खोजें|ग्राहकाची माहिती शोधा|Customer details dhoondhein
Save a bill photo|बिल की फोटो सहेजें|बिलाचा फोटो जतन करा|Bill ka photo save karein
See verified business benefits|सत्यापित व्यापार लाभ देखें|पडताळलेले व्यावसायिक फायदे पहा|Verified business benefits dekhein
Reconnect with customers|ग्राहकों से फिर संपर्क करें|ग्राहकांशी पुन्हा संपर्क साधा|Customers se dobara sampark karein
See business performance|व्यापार की प्रगति देखें|व्यवसायाची प्रगती पहा|Business ki progress dekhein
Frontend demo v4.0|फ्रंटएंड डेमो v4.0|फ्रंटएंड डेमो v4.0|Frontend demo v4.0
Continue with Google|Google से लॉगिन करें|Google ने लॉगिन करा|Google se login karein
Email OTP sign-in|ईमेल OTP से लॉगिन|ईमेल OTP ने लॉगिन|Email OTP se login
Your cloud account|आपका क्लाउड खाता|तुमचे क्लाउड खाते|Aapka cloud account
Your verified sign-in and private business profile.|आपका सत्यापित लॉगिन और निजी व्यापार प्रोफ़ाइल।|तुमचे पडताळलेले लॉगिन आणि खासगी व्यवसाय प्रोफाइल.|Aapka verified login aur private business profile.
Signed in with a verified account|सत्यापित खाते से लॉगिन हुआ|पडताळलेल्या खात्याने लॉगिन झाले|Verified account se login hua
Cloud profile pilot only. Billing, stock, transactions, file backup and subscription payments are not connected to this account yet. Do not enter real accounting records in the local demo.|केवल क्लाउड प्रोफ़ाइल परीक्षण। बिलिंग, स्टॉक, लेनदेन, बैकअप और सदस्यता भुगतान अभी इस खाते से नहीं जुड़े हैं। डेमो में असली हिसाब न डालें।|फक्त क्लाउड प्रोफाइल चाचणी. बिलिंग, साठा, व्यवहार, बॅकअप आणि सदस्यत्वाचे पैसे अजून खात्याशी जोडलेले नाहीत. डेमोमध्ये खरी नोंद करू नका.|Abhi cloud profile ka pilot hai. Billing, stock, transactions, file backup aur subscription payments account se connect nahi hue hain. Demo mein asli hisaab na daalein.
Loading your cloud profile…|आपकी क्लाउड प्रोफ़ाइल लोड हो रही है…|तुमचे क्लाउड प्रोफाइल लोड होत आहे…|Aapka cloud profile load ho raha hai…
Contact phone (not verified)|संपर्क नंबर (सत्यापित नहीं)|संपर्क क्रमांक (पडताळलेला नाही)|Contact number (verified nahi)
Save cloud profile|क्लाउड प्रोफ़ाइल सहेजें|क्लाउड प्रोफाइल जतन करा|Cloud profile save karein
Business profile saved securely in your account.|व्यापार प्रोफ़ाइल आपके खाते में सुरक्षित सहेजी गई।|व्यवसाय प्रोफाइल तुमच्या खात्यात सुरक्षित जतन झाले.|Business profile aapke account mein save ho gaya.
Sign out of cloud account|क्लाउड खाते से लॉगआउट|क्लाउड खात्यातून लॉगआउट|Cloud account se logout karein
For cloud account deletion, contact support. Financial records in your local demo are separate.|क्लाउड खाता हटाने के लिए सहायता से संपर्क करें। स्थानीय डेमो के रिकॉर्ड अलग हैं।|क्लाउड खाते हटवण्यासाठी मदतीशी संपर्क साधा. स्थानिक डेमोच्या नोंदी वेगळ्या आहेत.|Cloud account delete karne ke liye support se contact karein. Local demo records alag hain.
Could not load cloud profile. Please reload and try again.|क्लाउड प्रोफ़ाइल लोड नहीं हुई। फिर से कोशिश करें।|क्लाउड प्रोफाइल लोड झाले नाही. पुन्हा प्रयत्न करा.|Cloud profile load nahi hua. Reload karke dobara try karein.
Could not save cloud profile. Please try again.|क्लाउड प्रोफ़ाइल सहेजी नहीं गई। फिर से कोशिश करें।|क्लाउड प्रोफाइल जतन झाले नाही. पुन्हा प्रयत्न करा.|Cloud profile save nahi hua. Dobara try karein.
Could not sign out. Please try again.|लॉगआउट नहीं हुआ। फिर से कोशिश करें।|लॉगआउट झाले नाही. पुन्हा प्रयत्न करा.|Logout nahi hua. Dobara try karein.
Checking secure sign-in|सुरक्षित लॉगिन की जाँच|सुरक्षित लॉगिन तपासत आहोत|Secure login check ho raha hai
Please wait…|कृपया प्रतीक्षा करें…|कृपया प्रतीक्षा करा…|Thoda intezaar karein…
Welcome to DukaanMitraAI|DukaanMitraAI में स्वागत है|DukaanMitraAI मध्ये स्वागत आहे|DukaanMitraAI mein swagat hai
Sign in without SMS charges.|बिना SMS शुल्क के लॉगिन करें।|SMS शुल्काशिवाय लॉगिन करा.|SMS charges ke bina login karein.
Could not verify your session. Please sign in again.|आपका सत्र सत्यापित नहीं हुआ। फिर लॉगिन करें।|तुमचे सत्र पडताळले नाही. पुन्हा लॉगिन करा.|Session verify nahi hua. Dobara login karein.
Cloud sign-in is prepared but not activated yet. Provider configuration is pending. No email or OTP is collected in this demo.|क्लाउड लॉगिन तैयार है लेकिन अभी सक्रिय नहीं है। सेवा सेटअप बाकी है। डेमो में ईमेल या OTP नहीं लिया जाता।|क्लाउड लॉगिन तयार आहे पण अजून सुरू नाही. सेवा सेटअप बाकी आहे. डेमोमध्ये ईमेल किंवा OTP घेतला जात नाही.|Cloud login ready hai, abhi active nahi. Provider setup baaki hai. Demo mein email ya OTP nahi liya jaata.
OR|या|किंवा|YA
Email address|ईमेल पता|ईमेल पत्ता|Email address
Resend email code|ईमेल कोड फिर भेजें|ईमेल कोड पुन्हा पाठवा|Email code dobara bhejein
Get login code on email|ईमेल पर लॉगिन कोड पाएँ|ईमेलवर लॉगिन कोड मिळवा|Email par login code paayein
Check your inbox for the login code.|लॉगिन कोड के लिए ईमेल देखें।|लॉगिन कोडसाठी ईमेल पहा.|Login code ke liye email check karein.
Six-digit email code|छह अंकों का ईमेल कोड|सहा अंकी ईमेल कोड|6 digit email code
Verify email code|ईमेल कोड सत्यापित करें|ईमेल कोड पडताळा|Email code verify karein
Google or email confirms your account, not your mobile number. No SMS is sent.|Google या ईमेल आपके खाते की पुष्टि करते हैं, मोबाइल नंबर की नहीं। SMS नहीं भेजा जाता।|Google किंवा ईमेल खात्याची पुष्टी करतात, मोबाइल क्रमांकाची नाही. SMS पाठवला जात नाही.|Google ya email account verify karta hai, mobile number nahi. SMS nahi bheja jaata.
Google sign-in could not start. Please try again.|Google लॉगिन शुरू नहीं हुआ। फिर कोशिश करें।|Google लॉगिन सुरू झाले नाही. पुन्हा प्रयत्न करा.|Google login shuru nahi hua. Dobara try karein.
Could not send a login code. Check the email or try again later.|लॉगिन कोड नहीं भेजा जा सका। ईमेल जाँचें या बाद में कोशिश करें।|लॉगिन कोड पाठवता आला नाही. ईमेल तपासा किंवा नंतर प्रयत्न करा.|Login code nahi bhej paaye. Email check karein ya baad mein try karein.
Code invalid or expired. Check the code or request a new one.|कोड गलत या समाप्त हो गया। नया कोड मँगाएँ या जाँचें।|कोड चुकीचा किंवा कालबाह्य आहे. कोड तपासा किंवा नवीन मागवा.|Code galat ya expire ho gaya. Check karein ya naya code mangayein.
Security check unavailable. Reload or use Google Sign-in.|सुरक्षा जाँच उपलब्ध नहीं है। रीलोड करें या Google लॉगिन करें।|सुरक्षा तपासणी उपलब्ध नाही. रीलोड करा किंवा Google लॉगिन करा.|Security check available nahi. Reload karein ya Google login use karein.
Explore without signing in|बिना लॉगिन के देखें|लॉगिनशिवाय पहा|Bina login ke explore karein
Use fictional demo data only. Your local demo is not synced to a cloud account.|केवल काल्पनिक डेमो डेटा इस्तेमाल करें। स्थानीय डेमो क्लाउड खाते से सिंक नहीं है।|फक्त काल्पनिक डेमो डेटा वापरा. स्थानिक डेमो क्लाउड खात्याशी सिंक नाही.|Sirf sample demo data use karein. Local demo cloud account se sync nahi hai.
This mobile number is for contact only. Open Sign-in to access the separate cloud account.|यह मोबाइल नंबर केवल संपर्क के लिए है। क्लाउड खाते के लिए लॉगिन खोलें।|हा मोबाइल क्रमांक फक्त संपर्कासाठी आहे. क्लाउड खात्यासाठी लॉगिन उघडा.|Mobile number sirf contact ke liye hai. Alag cloud account ke liye login kholein.
This is your local demo workspace. Google Sign-in and Email OTP are available on the separate cloud sign-in page once activated. Your demo records are not uploaded.|यह स्थानीय डेमो है। सक्रिय होने पर Google लॉगिन और ईमेल OTP अलग क्लाउड लॉगिन पेज पर मिलेंगे। डेमो रिकॉर्ड अपलोड नहीं होते।|हा स्थानिक डेमो आहे. सक्रिय झाल्यावर Google लॉगिन आणि ईमेल OTP वेगळ्या क्लाउड लॉगिन पेजवर मिळतील. डेमो नोंदी अपलोड होत नाहीत.|Yeh local demo hai. Activate hone par Google aur Email OTP alag cloud login page par milenge. Demo records upload nahi hote.
Cloud pilot|क्लाउड परीक्षण|क्लाउड चाचणी|Cloud pilot
Saved to cloud|क्लाउड में सेव हुआ|क्लाउडमध्ये जतन केले|Cloud mein save hua
Saving…|सेव हो रहा है…|जतन करत आहे…|Save ho raha hai…
Save failed|सेव नहीं हुआ|जतन झाले नाही|Save nahi hua
Checking connection|कनेक्शन जाँच रहे हैं|कनेक्शन तपासत आहोत|Connection check ho raha hai
Newer version available|नया डेटा उपलब्ध है|नवीन नोंदी उपलब्ध आहेत|Naya data available hai
Conflicting edits|दूसरे डिवाइस पर भी बदलाव हुए हैं|दुसऱ्या डिव्हाइसवरही बदल झाले आहेत|Doosre device par bhi changes hue hain
Unsaved changes. Export before reloading.|बदलाव सेव नहीं हुए। रीलोड करने से पहले एक्सपोर्ट करें।|बदल जतन झाले नाहीत. पुन्हा लोड करण्यापूर्वी निर्यात करा.|Changes save nahi hue. Reload se pehle export karein.
Export|निर्यात करें|निर्यात करा|Export karein
Retry|दोबारा कोशिश करें|पुन्हा प्रयत्न करा|Phir try karein
Reload|फिर लोड करें|पुन्हा लोड करा|Reload karein
Use test data only.|सिर्फ़ परीक्षण डेटा डालें।|फक्त चाचणीसाठी माहिती भरा.|Sirf test data daalein.
Previous versions|पिछले संस्करण|मागील आवृत्त्या|Purane versions
Restore|वापस लाएँ|पुनर्संचयित करा|Restore karein
Replace current records with this version?|मौजूदा रिकॉर्ड की जगह यह संस्करण लाएँ?|सध्याच्या नोंदींऐवजी ही आवृत्ती वापरायची का?|Abhi ke records ko is version se replace karein?
Cloud pilot. Your records and bill photos will be stored in your account. Use test data only.|आपके रिकॉर्ड और बिल की तस्वीरें खाते में सेव होंगी। सिर्फ़ परीक्षण डेटा डालें।|नोंदी आणि बिलांचे फोटो खात्यात जतन होतील. फक्त चाचणीसाठी माहिती भरा.|Records aur bill photos cloud mein save honge. Sirf test data daalein.
Transactions include item and price snapshots.|लेनदेन में सामान और उसकी कीमत दर्ज होती है।|व्यवहारात वस्तू आणि किंमत नोंदवली जाते.|Har entry mein item aur uski price save hoti hai.
`.trim().split('\n')
const dict=new Map<string,[string,string,string]>()
for(const row of entries){const [key,hi,mr,hinglish]=row.split('|');if(key&&hi&&mr)dict.set(key,[hi,mr,hinglish||key])}
export function translate(text:string|number,language:Language){const key=String(text);const pair=dict.get(key);return language==='English'||!pair?key:pair[language==='Hindi'?0:language==='Marathi'?1:2]}
export function useT(){const {data}=useBusiness();return (text:string|number)=>translate(text,data.profile.language)}
