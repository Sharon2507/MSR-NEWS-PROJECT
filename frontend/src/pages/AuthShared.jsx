import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { useApp } from '../context';
// ============================================
// AUTH INPUT AND BUTTON STYLES
// ============================================
export const inputCls = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-gray-800 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10';
export const submitBtn = 'w-full rounded-xl bg-gradient-to-r from-[#e31e26] to-[#ff6548] py-2 text-sm font-bold text-white shadow-lg shadow-red-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60';
// ============================================
// ENGLISH TO TELUGU TRANSLATIONS
// ============================================
const translations = {
    'Login': 'లాగిన్',
    'User Login': 'వినియోగదారు లాగిన్',
    'Welcome Back!': 'తిరిగి స్వాగతం!',
    'Register': 'నమోదు',
    'Sign In': 'సైన్ ఇన్',
    'Sign Up': 'సైన్ అప్',
    'Email': 'ఈమెయిల్',
    'Email Address': 'ఈమెయిల్ చిరునామా',
    'Mobile Number': 'మొబైల్ నంబర్',
    'Email or Mobile Number': 'ఈమెయిల్ లేదా మొబైల్ నంబర్',
    'Email / Mobile Number': 'ఈమెయిల్ / మొబైల్ నంబర్',
    'Password': 'పాస్‌వర్డ్',
    'Confirm Password': 'పాస్‌వర్డ్ నిర్ధారించండి',
    'Full Name': 'పూర్తి పేరు',
    'Enter your name': 'మీ పేరు నమోదు చేయండి',
    'Enter your email': 'మీ ఈమెయిల్ నమోదు చేయండి',
    'Enter your password': 'మీ పాస్‌వర్డ్ నమోదు చేయండి',
    'Create password': 'పాస్‌వర్డ్ సృష్టించండి',
    'Confirm password': 'పాస్‌వర్డ్ నిర్ధారించండి',
    'Forgot Password?': 'పాస్‌వర్డ్ మర్చిపోయారా?',
    'Continue with Google': 'Google తో కొనసాగించండి',
    'Or continue with': 'లేదా దీనితో కొనసాగించండి',
    'Already have an account?': 'మీకు ఇప్పటికే ఖాతా ఉందా?',
    "Don't have an account?": 'మీకు ఖాతా లేదా?',
    "Don't have a reporter account?": 'మీకు రిపోర్టర్ ఖాతా లేదా?',
    'Create Account': 'ఖాతా సృష్టించండి',
    'Welcome Back': 'తిరిగి స్వాగతం',
    'Create Your Account': 'మీ ఖాతాను సృష్టించండి',
    'Join MSR NEWS and stay updated': 'MSR NEWS లో చేరి తాజా వార్తలను తెలుసుకోండి',
    'Login to your MSR NEWS Account': 'మీ MSR NEWS ఖాతాలోకి లాగిన్ అవ్వండి',
    'Login to your MSR NEWS Reporter Account': 'మీ MSR NEWS రిపోర్టర్ ఖాతాలోకి లాగిన్ అవ్వండి',
    'Sign in to your MSR NEWS account': 'మీ MSR NEWS ఖాతాలోకి సైన్ ఇన్ చేయండి',
    'Please complete all fields.': 'దయచేసి అన్ని వివరాలను నమోదు చేయండి.',
    'Full name is required.': 'పూర్తి పేరు నమోదు చేయండి.',
    'Email is required.': 'ఈమెయిల్ నమోదు చేయండి.',
    'Mobile number is required.': 'మొబైల్ నంబర్ నమోదు చేయండి.',
    'Password is required.': 'పాస్‌వర్డ్ నమోదు చేయండి.',
    'Please confirm your password.': 'దయచేసి పాస్‌వర్డ్ నిర్ధారించండి.',
    'Reporter ID is required.': 'రిపోర్టర్ ఐడి నమోదు చేయండి.',
    'Address is required.': 'చిరునామా నమోదు చేయండి.',
    'Enter a valid email address.': 'సరైన ఈమెయిల్ చిరునామా నమోదు చేయండి.',
    'Enter a valid mobile number.': 'సరైన మొబైల్ నంబర్ నమోదు చేయండి.',
    'Password must contain at least 8 characters.': 'పాస్‌వర్డ్‌లో కనీసం 8 అక్షరాలు ఉండాలి.',
    'Password must contain at least 6 characters.': 'పాస్‌వర్డ్‌లో కనీసం 6 అక్షరాలు ఉండాలి.',
    'Passwords do not match.': 'పాస్‌వర్డ్‌లు సరిపోలడం లేదు.',
    'This email is already registered.': 'ఈ ఈమెయిల్ ఇప్పటికే నమోదు చేయబడింది.',
    'This mobile number is already registered.': 'ఈ మొబైల్ నంబర్ ఇప్పటికే నమోదు చేయబడింది.',
    'This Reporter ID is already registered.': 'ఈ రిపోర్టర్ ఐడి ఇప్పటికే నమోదు చేయబడింది.',
    'Account not found. Please register first.': 'ఖాతా కనుగొనబడలేదు. దయచేసి ముందుగా నమోదు చేసుకోండి.',
    'Incorrect password.': 'తప్పు పాస్‌వర్డ్.',
    'Account created successfully.': 'ఖాతా విజయవంతంగా సృష్టించబడింది.',
    'Registration successful! Please login.': 'నమోదు విజయవంతమైంది! దయచేసి లాగిన్ చేయండి.',
    'Registration failed. Please try again.': 'నమోదు విఫలమైంది. మళ్లీ ప్రయత్నించండి.',
    'Creating Account...': 'ఖాతా సృష్టించబడుతోంది...',
    'Enter registered email or mobile': 'నమోదు చేసిన ఈమెయిల్ లేదా మొబైల్ నమోదు చేయండి',
    '10-digit number': '10 అంకెల నంబర్',
    'Reporter Login': 'రిపోర్టర్ లాగిన్',
    'Reporter Registration': 'రిపోర్టర్ నమోదు',
    'Reporter Sign In': 'రిపోర్టర్ సైన్ ఇన్',
    'Sign in to your MSR NEWS reporter account': 'మీ MSR NEWS రిపోర్టర్ ఖాతాలోకి సైన్ ఇన్ చేయండి',
    'Join MSR NEWS as a reporter (demo)': 'రిపోర్టర్‌గా MSR NEWS లో చేరండి (డెమో)',
    'Reporter ID': 'రిపోర్టర్ ఐడి',
    'Reporter ID Number': 'రిపోర్టర్ ఐడి నంబర్',
    'Enter your Reporter ID': 'మీ రిపోర్టర్ ఐడి నమోదు చేయండి',
    'Address': 'చిరునామా',
    'District': 'జిల్లా',
    'Details': 'వివరాలు',
    'ID Document': 'గుర్తింపు పత్రం',
    'Photo': 'ఫోటో',
    'Face Check': 'ముఖ ధృవీకరణ',
    'OTP': 'ఓటీపీ',
    'Continue': 'కొనసాగించండి',
    'Back': 'వెనుకకు',
    'Submit': 'సమర్పించండి',
    'Verify OTP': 'ఓటీపీ ధృవీకరించండి',
    'Upload ID Document': 'గుర్తింపు పత్రాన్ని అప్‌లోడ్ చేయండి',
    'Upload Photo': 'ఫోటో అప్‌లోడ్ చేయండి',
    'Open Camera': 'కెమెరా తెరవండి',
    'Capture Photo': 'ఫోటో తీయండి',
    'Retake': 'మళ్లీ తీయండి',
    'Cancel': 'రద్దు చేయండి',
    'Registration Submitted': 'నమోదు సమర్పించబడింది',
    'Thank you for registering!': 'నమోదు చేసుకున్నందుకు ధన్యవాదాలు!',
    'Your reporter application has been received.': 'మీ రిపోర్టర్ దరఖాస్తు అందింది.',
    'Verification Status': 'ధృవీకరణ స్థితి',
    'Pending Verification': 'ధృవీకరణ పెండింగ్‌లో ఉంది',
    'Under Review': 'పరిశీలనలో ఉంది',
    'Approved': 'ఆమోదించబడింది',
    'Rejected': 'తిరస్కరించబడింది',
    'Show password': 'పాస్‌వర్డ్ చూపించండి',
    'Hide password': 'పాస్‌వర్డ్ దాచండి',
    'Enter full name': 'పూర్తి పేరు నమోదు చేయండి',
    'Street, city': 'వీధి, నగరం',
    'Register as Reporter': 'రిపోర్టర్‌గా నమోదు చేసుకోండి',
    'Already a reporter?': 'మీరు ఇప్పటికే రిపోర్టరా?',
    'Your documents are under review. Dashboard access will be available after approval.': 'మీ పత్రాలు పరిశీలనలో ఉన్నాయి. ఆమోదం పొందిన తర్వాత డాష్‌బోర్డ్ అందుబాటులో ఉంటుంది.',
    'Your account is pending verification. Dashboard access will be available after approval.': 'మీ ఖాతా ధృవీకరణ కోసం వేచి ఉంది. ఆమోదం పొందిన తర్వాత డాష్‌బోర్డ్ అందుబాటులో ఉంటుంది.',
    'Your reporter application was rejected. Please contact the MSR NEWS desk.': 'మీ రిపోర్టర్ దరఖాస్తు తిరస్కరించబడింది. దయచేసి MSR NEWS కార్యాలయాన్ని సంప్రదించండి.',
    'Reporter account not found. Please register first.': 'రిపోర్టర్ ఖాతా కనుగొనబడలేదు. దయచేసి ముందుగా నమోదు చేసుకోండి.',
    'Reporter ID does not match.': 'రిపోర్టర్ ఐడి సరిపోలడం లేదు.',
    'Incorrect OTP. Demo OTP is 123456.': 'ఓటీపీ తప్పు. డెమో ఓటీపీ 123456.',
    'Please enter a 6-digit OTP.': 'దయచేసి 6 అంకెల ఓటీపీ నమోదు చేయండి.',
    'Please upload an ID document.': 'దయచేసి గుర్తింపు పత్రాన్ని అప్‌లోడ్ చేయండి.',
    'Please capture or upload a photograph.': 'దయచేసి ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి.',
    'Complete the simulated face verification first.': 'ముందుగా డెమో ముఖ ధృవీకరణ పూర్తి చేయండి.',
    'Camera is not available. Please upload a photo instead.': 'కెమెరా అందుబాటులో లేదు. దయచేసి ఫోటో అప్‌లోడ్ చేయండి.',
    'Please select an image or PDF file.': 'దయచేసి చిత్రం లేదా PDF ఫైల్ ఎంచుకోండి.',
    'Please select an image file.': 'దయచేసి చిత్రం ఫైల్ ఎంచుకోండి.',
    'Unable to read the selected document.': 'ఎంచుకున్న పత్రాన్ని చదవలేకపోయాము.',
    'Unable to read the selected photo.': 'ఎంచుకున్న ఫోటోను చదవలేకపోయాము.',
    'Demo only: identity documents are not checked by a verification service.': 'ఇది డెమో మాత్రమే: గుర్తింపు పత్రాలు ధృవీకరణ సేవ ద్వారా తనిఖీ చేయబడవు.',
    'Camera capture is a local demo. Your photo is not sent to a server.': 'కెమెరా ఫోటో డెమో మాత్రమే. మీ ఫోటో సర్వర్‌కు పంపబడదు.',
    'This is simulated face verification only. It does not perform biometric identity matching.': 'ఇది డెమో ముఖ ధృవీకరణ మాత్రమే. బయోమెట్రిక్ గుర్తింపు తనిఖీ చేయబడదు.',
    'Face Verification': 'ముఖ ధృవీకరణ',
    'Face Verification Passed (Demo)': 'ముఖ ధృవీకరణ విజయవంతమైంది (డెమో)',
    'Run Face Verification': 'ముఖ ధృవీకరణ ప్రారంభించండి',
    'Checking...': 'తనిఖీ జరుగుతోంది...',
    'Demo OTP:': 'డెమో ఓటీపీ:',
    'No real SMS is sent.': 'నిజమైన SMS పంపబడదు.',
    'Enter 6-digit OTP': '6 అంకెల ఓటీపీ నమోదు చేయండి',
    'Verify OTP & Submit Registration': 'ఓటీపీ ధృవీకరించి నమోదు సమర్పించండి',
    'Your account status is Pending Verification. You can check the demo status below.': 'మీ ఖాతా ధృవీకరణ కోసం వేచి ఉంది. కింద డెమో స్థితిని చూడవచ్చు.',
    'View Verification Status': 'ధృవీకరణ స్థితిని చూడండి',
    'Your reporter account is approved in this demo.': 'ఈ డెమోలో మీ రిపోర్టర్ ఖాతా ఆమోదించబడింది.',
    'Your application is waiting for review. The status button below simulates the review workflow.': 'మీ దరఖాస్తు పరిశీలన కోసం వేచి ఉంది. కింది బటన్ డెమో ప్రక్రియను చూపిస్తుంది.',
    'Simulate Next Verification Step': 'తదుపరి ధృవీకరణ దశను చూపించండి',
    'Open Reporter Dashboard': 'రిపోర్టర్ డాష్‌బోర్డ్ తెరవండి',
    'Back to Home': 'హోమ్‌కు తిరిగి వెళ్లండి',
    'Demo face verification completed.': 'డెమో ముఖ ధృవీకరణ పూర్తయింది.',
    'Reporter registration submitted successfully.': 'రిపోర్టర్ నమోదు విజయవంతంగా సమర్పించబడింది.',
    'Run the simulated face check to continue.': 'కొనసాగించడానికి డెమో ముఖ తనిఖీని ప్రారంభించండి.',
    'PDF document selected successfully.': 'PDF పత్రం విజయవంతంగా ఎంచుకోబడింది.',
    'Image or PDF': 'చిత్రం లేదా PDF',
    'Enter 123456': '123456 నమోదు చేయండి',
};

// ============================================
// ENGLISH TO HINDI TRANSLATIONS
// ============================================
const hindiTranslations = {
    'Login': 'लॉग इन',
    'User Login': 'यूज़र लॉग इन',
    'Welcome Back!': 'वापसी पर स्वागत है!',
    'Register': 'रजिस्टर करें',
    'Sign In': 'साइन इन करें',
    'Sign Up': 'साइन अप करें',
    'Email': 'ईमेल',
    'Email Address': 'ईमेल पता',
    'Mobile Number': 'मोबाइल नंबर',
    'Email or Mobile Number': 'ईमेल या मोबाइल नंबर',
    'Email / Mobile Number': 'ईमेल / मोबाइल नंबर',
    'Password': 'पासवर्ड',
    'Confirm Password': 'पासवर्ड की पुष्टि करें',
    'Full Name': 'पूरा नाम',
    'Enter your name': 'अपना नाम दर्ज करें',
    'Enter your email': 'अपना ईमेल दर्ज करें',
    'Enter your password': 'अपना पासवर्ड दर्ज करें',
    'Create password': 'पासवर्ड बनाएँ',
    'Confirm password': 'पासवर्ड की पुष्टि करें',
    'Forgot Password?': 'पासवर्ड भूल गए?',
    'Continue with Google': 'Google के साथ जारी रखें',
    'Or continue with': 'या इसके साथ जारी रखें',
    'Already have an account?': 'क्या आपका पहले से खाता है?',
    "Don't have an account?": 'क्या आपका खाता नहीं है?',
    "Don't have a reporter account?": 'क्या आपका रिपोर्टर खाता नहीं है?',
    'Create Account': 'खाता बनाएँ',
    'Welcome Back': 'वापसी पर स्वागत है',
    'Create Your Account': 'अपना खाता बनाएँ',
    'Join MSR NEWS and stay updated': 'MSR NEWS से जुड़ें और अपडेट रहें',
    'Login to your MSR NEWS Account': 'अपने MSR NEWS खाते में लॉग इन करें',
    'Login to your MSR NEWS Reporter Account': 'अपने MSR NEWS रिपोर्टर खाते में लॉग इन करें',
    'Sign in to your MSR NEWS account': 'अपने MSR NEWS खाते में साइन इन करें',
    'Please complete all fields.': 'कृपया सभी फ़ील्ड भरें।',
    'Full name is required.': 'पूरा नाम दर्ज करना आवश्यक है।',
    'Email is required.': 'ईमेल दर्ज करना आवश्यक है।',
    'Mobile number is required.': 'मोबाइल नंबर दर्ज करना आवश्यक है।',
    'Please select your district.': 'कृपया अपना ज़िला चुनें।',
    'Password is required.': 'पासवर्ड दर्ज करना आवश्यक है।',
    'Please confirm your password.': 'कृपया अपने पासवर्ड की पुष्टि करें।',
    'Reporter ID is required.': 'रिपोर्टर आईडी दर्ज करना आवश्यक है।',
    'Address is required.': 'पता दर्ज करना आवश्यक है।',
    'Enter a valid email address.': 'कृपया मान्य ईमेल पता दर्ज करें।',
    'Enter a valid mobile number.': 'कृपया मान्य मोबाइल नंबर दर्ज करें।',
    'Password must contain at least 8 characters.': 'पासवर्ड में कम से कम 8 अक्षर होने चाहिए।',
    'Password must contain at least 6 characters.': 'पासवर्ड में कम से कम 6 अक्षर होने चाहिए।',
    'Passwords do not match.': 'पासवर्ड मेल नहीं खाते।',
    'This email is already registered.': 'यह ईमेल पहले से पंजीकृत है।',
    'This mobile number is already registered.': 'यह मोबाइल नंबर पहले से पंजीकृत है।',
    'This Reporter ID is already registered.': 'यह रिपोर्टर आईडी पहले से पंजीकृत है।',
    'Account not found. Please register first.': 'खाता नहीं मिला। कृपया पहले रजिस्टर करें।',
    'Incorrect password.': 'पासवर्ड गलत है।',
    'Account created successfully.': 'खाता सफलतापूर्वक बन गया।',
    'Registration successful! Please login.': 'रजिस्ट्रेशन सफल रहा! कृपया लॉग इन करें।',
    'Registration failed. Please try again.': 'रजिस्ट्रेशन विफल रहा। कृपया फिर से प्रयास करें।',
    'Creating Account...': 'खाता बनाया जा रहा है...',
    'Enter registered email or mobile': 'पंजीकृत ईमेल या मोबाइल नंबर दर्ज करें',
    '10-digit number': '10 अंकों का नंबर',
    'Reporter Login': 'रिपोर्टर लॉग इन',
    'Reporter Registration': 'रिपोर्टर रजिस्ट्रेशन',
    'Reporter Sign In': 'रिपोर्टर साइन इन',
    'Sign in to your MSR NEWS reporter account': 'अपने MSR NEWS रिपोर्टर खाते में साइन इन करें',
    'Join MSR NEWS as a reporter (demo)': 'रिपोर्टर के रूप में MSR NEWS से जुड़ें (डेमो)',
    'Reporter ID': 'रिपोर्टर आईडी',
    'Reporter ID Number': 'रिपोर्टर आईडी नंबर',
    'Enter your Reporter ID': 'अपनी रिपोर्टर आईडी दर्ज करें',
    'Address': 'पता',
    'District': 'ज़िला',
    'Details': 'विवरण',
    'ID Document': 'पहचान दस्तावेज़',
    'Photo': 'फ़ोटो',
    'Face Check': 'चेहरे की जाँच',
    'OTP': 'ओटीपी',
    'Continue': 'जारी रखें',
    'Back': 'वापस',
    'Submit': 'जमा करें',
    'Verify OTP': 'ओटीपी सत्यापित करें',
    'Upload ID Document': 'पहचान दस्तावेज़ अपलोड करें',
    'Upload Photo': 'फ़ोटो अपलोड करें',
    'Open Camera': 'कैमरा खोलें',
    'Capture Photo': 'फ़ोटो लें',
    'Retake': 'दोबारा लें',
    'Cancel': 'रद्द करें',
    'Registration Submitted': 'रजिस्ट्रेशन जमा हो गया',
    'Thank you for registering!': 'रजिस्ट्रेशन करने के लिए धन्यवाद!',
    'Your reporter application has been received.': 'आपका रिपोर्टर आवेदन प्राप्त हो गया है।',
    'Verification Status': 'सत्यापन स्थिति',
    'Pending Verification': 'सत्यापन लंबित है',
    'Under Review': 'समीक्षाधीन',
    'Approved': 'स्वीकृत',
    'Rejected': 'अस्वीकृत',
    'Show password': 'पासवर्ड दिखाएँ',
    'Hide password': 'पासवर्ड छिपाएँ',
    'Enter full name': 'पूरा नाम दर्ज करें',
    'Street, city': 'सड़क, शहर',
    'Register as Reporter': 'रिपोर्टर के रूप में रजिस्टर करें',
    'Already a reporter?': 'क्या आप पहले से रिपोर्टर हैं?',
    'Your documents are under review. Dashboard access will be available after approval.': 'आपके दस्तावेज़ों की समीक्षा हो रही है। मंज़ूरी के बाद डैशबोर्ड उपलब्ध होगा।',
    'Your account is pending verification. Dashboard access will be available after approval.': 'आपका खाता सत्यापन के लिए लंबित है। मंज़ूरी के बाद डैशबोर्ड उपलब्ध होगा।',
    'Your reporter application was rejected. Please contact the MSR NEWS desk.': 'आपका रिपोर्टर आवेदन अस्वीकार कर दिया गया है। कृपया MSR NEWS डेस्क से संपर्क करें।',
    'Reporter account not found. Please register first.': 'रिपोर्टर खाता नहीं मिला। कृपया पहले रजिस्टर करें।',
    'Reporter ID does not match.': 'रिपोर्टर आईडी मेल नहीं खाती।',
    'Incorrect OTP. Demo OTP is 123456.': 'ओटीपी गलत है। डेमो ओटीपी 123456 है।',
    'Please enter a 6-digit OTP.': 'कृपया 6 अंकों का ओटीपी दर्ज करें।',
    'Please upload an ID document.': 'कृपया पहचान दस्तावेज़ अपलोड करें।',
    'Please capture or upload a photograph.': 'कृपया फ़ोटो लें या अपलोड करें।',
    'Complete the simulated face verification first.': 'कृपया पहले डेमो चेहरा सत्यापन पूरा करें।',
    'Camera is not available. Please upload a photo instead.': 'कैमरा उपलब्ध नहीं है। कृपया इसके बजाय फ़ोटो अपलोड करें।',
    'Please select an image or PDF file.': 'कृपया इमेज या PDF फ़ाइल चुनें।',
    'Please select an image file.': 'कृपया इमेज फ़ाइल चुनें।',
    'Unable to read the selected document.': 'चुना गया दस्तावेज़ पढ़ा नहीं जा सका।',
    'Unable to read the selected photo.': 'चुनी गई फ़ोटो पढ़ी नहीं जा सकी।',
    'Demo only: identity documents are not checked by a verification service.': 'केवल डेमो: पहचान दस्तावेज़ किसी सत्यापन सेवा द्वारा जाँचे नहीं जाते।',
    'Camera capture is a local demo. Your photo is not sent to a server.': 'कैमरा कैप्चर केवल स्थानीय डेमो है। आपकी फ़ोटो सर्वर पर नहीं भेजी जाती।',
    'This is simulated face verification only. It does not perform biometric identity matching.': 'यह केवल डेमो चेहरा सत्यापन है। इसमें बायोमेट्रिक पहचान मिलान नहीं होता।',
    'Face Verification': 'चेहरा सत्यापन',
    'Face Verification Passed (Demo)': 'चेहरा सत्यापन सफल (डेमो)',
    'Run Face Verification': 'चेहरा सत्यापन शुरू करें',
    'Checking...': 'जाँच हो रही है...',
    'Demo OTP:': 'डेमो ओटीपी:',
    'No real SMS is sent.': 'कोई वास्तविक SMS नहीं भेजा जाता।',
    'Enter 6-digit OTP': '6 अंकों का ओटीपी दर्ज करें',
    'Verify OTP & Submit Registration': 'ओटीपी सत्यापित करें और रजिस्ट्रेशन जमा करें',
    'Your account status is Pending Verification. You can check the demo status below.': 'आपके खाते का सत्यापन लंबित है। आप नीचे डेमो स्थिति देख सकते हैं।',
    'View Verification Status': 'सत्यापन स्थिति देखें',
    'Your reporter account is approved in this demo.': 'इस डेमो में आपका रिपोर्टर खाता स्वीकृत है।',
    'Your application is waiting for review. The status button below simulates the review workflow.': 'आपका आवेदन समीक्षा की प्रतीक्षा में है। नीचे दिया गया स्थिति बटन समीक्षा प्रक्रिया का डेमो दिखाता है।',
    'Simulate Next Verification Step': 'अगले सत्यापन चरण का डेमो चलाएँ',
    'Open Reporter Dashboard': 'रिपोर्टर डैशबोर्ड खोलें',
    'Back to Home': 'होम पर वापस जाएँ',
    'Demo face verification completed.': 'डेमो चेहरा सत्यापन पूरा हुआ।',
    'Reporter registration submitted successfully.': 'रिपोर्टर रजिस्ट्रेशन सफलतापूर्वक जमा हुआ।',
    'Run the simulated face check to continue.': 'जारी रखने के लिए डेमो चेहरा जाँच शुरू करें।',
    'PDF document selected successfully.': 'PDF दस्तावेज़ सफलतापूर्वक चुना गया।',
    'Image or PDF': 'इमेज या PDF',
    'Enter 123456': '123456 दर्ज करें',
    'Remember me': 'मुझे याद रखें',
    'Name must contain at least 3 characters.': 'नाम में कम से कम 3 अक्षर होने चाहिए।',
    'This email or mobile number is already registered.': 'यह ईमेल या मोबाइल नंबर पहले से पंजीकृत है।',
    'Document size must not exceed 5 MB.': 'दस्तावेज़ का आकार 5 MB से अधिक नहीं होना चाहिए।',
    'Only JPG, PNG or PDF documents are allowed.': 'केवल JPG, PNG या PDF दस्तावेज़ स्वीकार्य हैं।',
    'Please choose a document type first.': 'कृपया पहले दस्तावेज़ का प्रकार चुनें।',
    'Please choose which document you are uploading.': 'कृपया चुनें कि आप कौन-सा दस्तावेज़ अपलोड कर रहे हैं।',
    'Please select a JPG or PNG photo.': 'कृपया JPG या PNG फ़ोटो चुनें।',
    'Please upload the selected document.': 'कृपया चुना गया दस्तावेज़ अपलोड करें।',
    'Profile photo size must not exceed 3 MB.': 'प्रोफ़ाइल फ़ोटो का आकार 3 MB से अधिक नहीं होना चाहिए।',
    'Aadhaar Verification': 'आधार सत्यापन',
    'Frontend demo only. This does not contact UIDAI or send a real OTP.': 'यह केवल फ्रंटएंड डेमो है। यह UIDAI से संपर्क नहीं करता और वास्तविक ओटीपी नहीं भेजता।',
    'Demo OTP: 123456. Do not enter or store real Aadhaar details in this demo.': 'डेमो ओटीपी: 123456। इस डेमो में वास्तविक आधार विवरण दर्ज या संग्रहीत न करें।',
    'Demo OTP generated: 123456. No SMS was sent.': 'डेमो ओटीपी बनाया गया: 123456। कोई SMS नहीं भेजा गया।',
    'Aadhaar OTP demo verification completed.': 'आधार ओटीपी का डेमो सत्यापन पूरा हुआ।',
    'Aadhaar OTP verified (Demo)': 'आधार ओटीपी सत्यापित (डेमो)',
    'Enter a valid 12-digit Aadhaar number.': 'कृपया मान्य 12 अंकों का आधार नंबर दर्ज करें।',
    'Enter the 6-digit Aadhaar OTP.': '6 अंकों का आधार ओटीपी दर्ज करें।',
    'Please complete Aadhaar OTP verification before continuing.': 'आगे बढ़ने से पहले आधार ओटीपी सत्यापन पूरा करें।',
    'Please generate the demo OTP first.': 'कृपया पहले डेमो ओटीपी बनाएँ।',
    'Incorrect demo OTP. Use 123456.': 'डेमो ओटीपी गलत है। 123456 दर्ज करें।',
    'Resend Demo OTP': 'डेमो ओटीपी दोबारा भेजें',
    'Send OTP': 'ओटीपी भेजें',
    'Verify Aadhaar OTP': 'आधार ओटीपी सत्यापित करें',
};

// ============================================
// TRANSLATION FUNCTION
// ============================================
export const authText = (lang, value) => {
    if (typeof value !== 'string') return value;
    if (lang === 'te') return translations[value] || value;
    if (lang === 'hi') return hindiTranslations[value] || value;
    return value;
};
export function Field({ label, error, children }) {
    const { lang } = useApp();
    return (_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "block pl-1 text-base font-bold text-slate-700", children: authText(lang, label) }), children, error && (_jsx("p", { className: "pl-2 text-[11px] font-medium text-red-600", children: authText(lang, error) }))] }));
}
// ============================================
// GENERAL ERROR COMPONENT
// ============================================
export function FieldError({ children, }) {
    const { lang } = useApp();
    if (!children)
        return null;
    return (_jsx("p", { className: "text-xs font-medium text-red-600", children: typeof children === 'string'
            ? authText(lang, children)
            : children }));
}
// ============================================
// GOOGLE BUTTON
// ============================================
export function GoogleButton({ onClick, }) {
    const { lang } = useApp();
    return (_jsxs("button", { type: "button", onClick: onClick, className: "mt-3 flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md active:scale-[0.98]", children: [_jsxs("svg", { viewBox: "0 0 48 48", className: "h-5 w-5", "aria-hidden": "true", children: [_jsx("path", { fill: "#EA4335", d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" }), _jsx("path", { fill: "#4285F4", d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.72 7.18l7.23 5.6c4.22-3.9 7.53-9.65 7.53-17.25z" }), _jsx("path", { fill: "#FBBC05", d: "M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z" }), _jsx("path", { fill: "#34A853", d: "M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.23-5.6c-2.01 1.35-4.6 2.15-8.67 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48z" })] }), authText(lang, 'Continue with Google')] }));
}
// ============================================
// SHARED AUTHENTICATION LAYOUT
// ============================================
export function AuthShell({ title, subtitle, children, onGoogleClick, showGoogle = true, }) {
    const { lang, setLang } = useApp();
    const [languageOpen, setLanguageOpen] = React.useState(false);
    const languageRef = React.useRef(null);

    React.useEffect(() => {
        const handleOutsideClick = (event) => {
            if (languageRef.current && !languageRef.current.contains(event.target)) {
                setLanguageOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    const languages = [
        { code: 'en', label: 'English', short: 'ENG' },
        { code: 'te', label: 'తెలుగు', short: 'తెలుగు' },
        { code: 'hi', label: 'हिन्दी', short: 'हिन्दी' },
    ];
    const selectedLanguage = languages.find((item) => item.code === lang) || languages[0];
    const isLoginPage = title === 'User Login' || title === 'Reporter Login';
    const displayTitle = isLoginPage ? 'Welcome Back!' : title;
    const displaySubtitle = title === 'User Login'
        ? 'Login to your MSR NEWS Account'
        : title === 'Reporter Login'
            ? 'Login to your MSR NEWS Reporter Account'
            : subtitle;

    return (_jsx("div", { className: "auth-page relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-4 py-3 md:justify-end md:px-12 lg:px-20", children: _jsxs("div", { className: "relative z-10 w-full max-w-[420px] md:mr-4 lg:mr-8", children: [_jsxs("div", { className: "auth-shared-card flex h-[570px] max-h-[calc(100svh-24px)] min-h-0 w-full flex-col overflow-hidden rounded-[24px] border border-white/80 bg-gradient-to-t from-[#dbeafe] via-[#f8fbff] to-white shadow-[0_25px_65px_rgba(0,20,55,0.25)]", children: [_jsxs("div", { className: "flex min-h-0 flex-1 flex-col px-5 pt-2 pb-0", children: [
        _jsx("div", { className: "mb-1 flex shrink-0 justify-end", children: _jsxs("div", { className: "relative", ref: languageRef, children: [
            _jsxs("button", { type: "button", onClick: () => setLanguageOpen((prev) => !prev), "aria-expanded": languageOpen, "aria-label": "Select language", className: "flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#193768] shadow-sm transition hover:bg-slate-50", children: [
                _jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" }), _jsx("path", { d: "M2 12h20" })] }),
                _jsx("span", { children: selectedLanguage.short }),
                _jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: `transition-transform ${languageOpen ? 'rotate-180' : ''}`, children: _jsx("path", { d: "m6 9 6 6 6-6" }) })
            ] }),
            languageOpen && _jsx("div", { className: "absolute right-0 top-full z-50 mt-2 min-w-[145px] overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl", children: languages.map((item) => _jsxs("button", { type: "button", onClick: () => { setLang(item.code); setLanguageOpen(false); }, className: `flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${lang === item.code ? 'bg-[#193768] text-white' : 'text-slate-700 hover:bg-blue-50 hover:text-[#193768]'}`, children: [
                _jsx("span", { children: item.label }),
                lang === item.code && _jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: "m5 12 4 4L19 6" }) })
            ] }, item.code)) })
        ] }) }),
        _jsxs("div", { className: "mb-3 shrink-0 text-center", children: [_jsx("h1", { className: "text-2xl font-extrabold tracking-tight text-[#193768]", children: authText(lang, displayTitle) }), _jsx("p", { className: "mt-1 text-xs leading-relaxed text-slate-500", children: authText(lang, displaySubtitle) })] }),
        _jsx("div", { className: "auth-login-content min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain pr-2", children: children }),
        showGoogle && (_jsxs("div", { className: "shrink-0 bg-transparent pt-1", children: [_jsxs("div", { className: "my-2 flex items-center gap-3", children: [_jsx("div", { className: "h-px flex-1 bg-slate-200" }), _jsx("span", { className: "whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-slate-400", children: authText(lang, 'Or continue with') }), _jsx("div", { className: "h-px flex-1 bg-slate-200" })] }), _jsx(GoogleButton, { onClick: onGoogleClick })] }))] }),
        _jsx("div", { className: "h-[78px] w-full shrink-0 overflow-hidden", children: _jsx("img", { src: "/images/login-mark.png", alt: "World landmarks", className: "block h-full w-full object-cover object-bottom" }) })] }),
        _jsxs("p", { className: "absolute -bottom-7 left-0 w-full text-center text-[10px] tracking-wide text-white/90", children: ["© ", new Date().getFullYear(), " MSR NEWS. All rights reserved."] })] }) }));
}
