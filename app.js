// --- Universal Safe ID Generator ---
function generateId() {
    return 'id-' + Date.now() + '-' + Math.floor(Math.random() * 1000000);
}
// --- Dummy Data (Ready-to-Copy) ---
const dummyUsers = [
    { id: 1, name: "Arjun Kumar", image: "https://i.pravatar.cc/150?img=1", bloodGroup: "O+", location: "Chennai", distance: "2 km", credits: 45, connection: "1st" },
    { id: 2, name: "Priya Sharma", image: "https://i.pravatar.cc/150?img=2", bloodGroup: "A+", location: "Coimbatore", distance: "5 km", credits: 120, connection: "2nd" },
    { id: 3, name: "Rahul Verma", image: "https://i.pravatar.cc/150?img=3", bloodGroup: "B+", location: "Madurai", distance: "3 km", credits: 75, connection: "1st" },
    { id: 4, name: "Sneha Reddy", image: "https://i.pravatar.cc/150?img=4", bloodGroup: "AB+", location: "Salem", distance: "7 km", credits: 210, connection: "3rd" },
    { id: 5, name: "Vikram Singh", image: "https://i.pravatar.cc/150?img=5", bloodGroup: "O-", location: "Trichy", distance: "4 km", credits: 30, connection: "2nd" },
    { id: 6, name: "Divya Nair", image: "https://i.pravatar.cc/150?img=6", bloodGroup: "A-", location: "Erode", distance: "6 km", credits: 90, connection: "1st" },
    { id: 7, name: "Karthik Raj", image: "https://i.pravatar.cc/150?img=7", bloodGroup: "B-", location: "Vellore", distance: "8 km", credits: 55, connection: "3rd" },
    { id: 8, name: "Meena Iyer", image: "https://i.pravatar.cc/150?img=8", bloodGroup: "O+", location: "Tiruppur", distance: "1 km", credits: 150, connection: "2nd" },
    { id: 9, name: "Sanjay Patel", image: "https://i.pravatar.cc/150?img=9", bloodGroup: "AB-", location: "Thanjavur", distance: "9 km", credits: 20, connection: "1st" },
    { id: 10, name: "Anjali Das", image: "https://i.pravatar.cc/150?img=10", bloodGroup: "A+", location: "Chennai", distance: "2 km", credits: 65, connection: "2nd" },
    { id: 11, name: "Rohit Menon", image: "https://i.pravatar.cc/150?img=11", bloodGroup: "O-", location: "Coimbatore", distance: "6 km", credits: 180, connection: "3rd" },
    { id: 12, name: "Lakshmi Devi", image: "https://i.pravatar.cc/150?img=12", bloodGroup: "B+", location: "Madurai", distance: "5 km", credits: 40, connection: "1st" },
    { id: 13, name: "Manoj Kumar", image: "https://i.pravatar.cc/150?img=13", bloodGroup: "A-", location: "Salem", distance: "3 km", credits: 95, connection: "2nd" },
    { id: 14, name: "Pooja Singh", image: "https://i.pravatar.cc/150?img=14", bloodGroup: "O+", location: "Trichy", distance: "4 km", credits: 60, connection: "1st" },
    { id: 15, name: "Harish K", image: "https://i.pravatar.cc/150?img=15", bloodGroup: "AB+", location: "Erode", distance: "7 km", credits: 220, connection: "3rd" },
    { id: 16, name: "Nisha Thomas", image: "https://i.pravatar.cc/150?img=16", bloodGroup: "B-", location: "Vellore", distance: "2 km", credits: 80, connection: "2nd" },
    { id: 17, name: "Surya Prakash", image: "https://i.pravatar.cc/150?img=17", bloodGroup: "A+", location: "Tiruppur", distance: "3 km", credits: 50, connection: "1st" },
    { id: 18, name: "Keerthana R", image: "https://i.pravatar.cc/150?img=18", bloodGroup: "O-", location: "Thanjavur", distance: "5 km", credits: 130, connection: "2nd" },
    { id: 19, name: "Deepak Jain", image: "https://i.pravatar.cc/150?img=19", bloodGroup: "AB-", location: "Chennai", distance: "4 km", credits: 25, connection: "3rd" },
    { id: 20, name: "Aishwarya P", image: "https://i.pravatar.cc/150?img=20", bloodGroup: "B+", location: "Coimbatore", distance: "6 km", credits: 110, connection: "1st" },
    { id: 21, name: "Praveen S", image: "https://i.pravatar.cc/150?img=21", bloodGroup: "O+", location: "Madurai", distance: "2 km", credits: 70, connection: "2nd" },
    { id: 22, name: "Gayathri M", image: "https://i.pravatar.cc/150?img=22", bloodGroup: "A-", location: "Salem", distance: "3 km", credits: 35, connection: "3rd" },
    { id: 23, name: "Dinesh Kumar", image: "https://i.pravatar.cc/150?img=23", bloodGroup: "B-", location: "Trichy", distance: "4 km", credits: 140, connection: "1st" },
    { id: 24, name: "Revathi S", image: "https://i.pravatar.cc/150?img=24", bloodGroup: "AB+", location: "Erode", distance: "5 km", credits: 55, connection: "2nd" },
    { id: 25, name: "Vignesh R", image: "https://i.pravatar.cc/150?img=25", bloodGroup: "O-", location: "Vellore", distance: "6 km", credits: 85, connection: "1st" },
    { id: 26, name: "Shalini K", image: "https://i.pravatar.cc/150?img=26", bloodGroup: "A+", location: "Tiruppur", distance: "2 km", credits: 160, connection: "3rd" },
    { id: 27, name: "Ashok N", image: "https://i.pravatar.cc/150?img=27", bloodGroup: "B+", location: "Thanjavur", distance: "3 km", credits: 48, connection: "2nd" },
    { id: 28, name: "Priyanka V", image: "https://i.pravatar.cc/150?img=28", bloodGroup: "AB-", location: "Chennai", distance: "7 km", credits: 200, connection: "1st" },
    { id: 29, name: "Sathish Kumar", image: "https://i.pravatar.cc/150?img=29", bloodGroup: "O+", location: "Coimbatore", distance: "4 km", credits: 95, connection: "3rd" },
    { id: 30, name: "Monika R", image: "https://i.pravatar.cc/150?img=30", bloodGroup: "A-", location: "Madurai", distance: "5 km", credits: 60, connection: "2nd" }
];

// --- App Logic ---


// --- App Initialization ---

/**
 * LifePulse - Smart Emergency Blood Donation & SOS Alert System
 * Vanilla JavaScript Implementation
 */

// --- Translations ---
const translations = {
    en: {
        welcome_subtitle: "Smart Emergency Blood Donation System",
        get_started: "Sign In / Sign Up",
        back: "Back",
        auth_title: "Verification",
        auth_subtitle: "Enter your Aadhaar number to continue",
        aadhaar_label: "Aadhaar Number",
        aadhaar_error: "Invalid Aadhaar number (12 digits required)",
        generate_otp: "Generate OTP",
        otp_label: "Enter 6-digit OTP",
        otp_hint: "Use 123456 for testing",
        verify: "Verify & Continue",
        signup_title: "Create Profile",
        signup_subtitle: "Join our community of lifesavers",
        full_name: "Full Name",
        phone: "Phone Number",
        email: "Email Address",
        blood_group: "Blood Group",
        city: "City (District)",
        dob: "Date of Birth",
        gender: "Gender",
        male: "Male",
        female: "Female",
        other: "Other",
        new_donor: "I am a new donor",
        last_donation: "Last Donation Date",
        create_account: "Create Account",
        hello: "Hello",
        dashboard_welcome: "Ready to save lives today?",
        credits: "Credits",
        eligible_title: "Eligible to Donate",
        eligible_desc: "You can donate blood now. Your help is needed!",
        recovery_title: "In Recovery",
        recovery_desc: "You can donate again in",
        days: "days",
        availability: "Availability",
        ready: "Ready to Donate",
        ghost_mode_active: "Ghost Mode Active",
        post_sos: "Post SOS Alert",
        confirm_donation: "Confirm Successful Donation",
        sos_alerts: "SOS Alerts",
        search_location: "Search by location...",
        all_blood: "All Blood Groups",
        no_alerts: "No active SOS alerts found.",
        network: "Network",
        search_network: "Search by name or blood group...",
        leaderboard: "Leaderboard",
        top_lifesaver: "Top Lifesaver",
        leaderboard_desc: "Ranked by total donation credits",
        edit_profile: "Edit Profile",
        settings: "General Settings",
        support: "Donate / Support",
        logout: "Logout",
        identity_reveal: "Identity Reveal",
        identity_reveal_desc: "Show your phone number in SOS alerts",
        language: "Language Selection",
        appearance: "Appearance / Theme",
        light: "Light",
        dark: "Dark",
        system: "System",
        support_desc: "Funds support blood donation trust operations.",
        upi_id: "UPI ID",
        copy: "Copy",
        support_footer: "Every contribution helps us maintain the network and save more lives.",
        save_changes: "Save Changes",
        hospital_name: "Hospital Name",
        urgency: "Urgency Level",
        high: "High",
        medium: "Medium",
        low: "Low",
        contact_number: "Contact Number",
        location: "Location / City",
        post_alert: "Post Alert",
        sos_form_desc: "Fill in the details for emergency blood requirement.",
        nav_dashboard: "Dashboard",
        nav_network: "Network",
        nav_sos: "SOS",
        nav_leaderboard: "Leaderboard",
        nav_profile: "Profile",
        update_donation_date: "Update Donation Date",
        confirm_delete: "Are you sure you want to delete this SOS alert?",
        delete: "Delete",
        cancel: "Cancel",
        call: "Call",
        share: "Share",
        copied: "Copied!",
        age_error: "You must be 18+ to register.",
        donation_success: "Donation recorded! +10 credits earned.",
        profile_updated: "Profile updated successfully.",
        sos_posted: "SOS alert posted successfully.",
        not_available: "Not Available Now",
        follow: "Follow",
        following: "Following",
        chat: "Chat",
        chat_placeholder: "Type a message..."
    },
    ta: {
        welcome_subtitle: "ஸ்மார்ட் அவசர இரத்த தான அமைப்பு",
        get_started: "உள்நுழைக / பதிவு செய்க",
        back: "பின்செல்",
        auth_title: "சரிபார்ப்பு",
        auth_subtitle: "தொடர உங்கள் ஆதார் எண்ணை உள்ளிடவும்",
        aadhaar_label: "ஆதார் எண்",
        aadhaar_error: "தவறான ஆதார் எண் (12 இலக்கங்கள் தேவை)",
        generate_otp: "OTP-ஐ உருவாக்கு",
        otp_label: "6 இலக்க OTP-ஐ உள்ளிடவும்",
        otp_hint: "சோதனைக்கு 123456 ஐப் பயன்படுத்தவும்",
        verify: "சரிபார்த்து தொடரவும்",
        signup_title: "சுயவிவரத்தை உருவாக்கு",
        signup_subtitle: "உயிர்காப்பாளர் சமூகத்தில் இணையுங்கள்",
        full_name: "முழு பெயர்",
        phone: "தொலைபேசி எண்",
        email: "மின்னஞ்சல் முகவரி",
        blood_group: "இரத்த வகை",
        city: "நகரம் (மாவட்டம்)",
        dob: "பிறந்த தேதி",
        gender: "பாலினம்",
        male: "ஆண்",
        female: "பெண்",
        other: "மற்றவை",
        new_donor: "நான் ஒரு புதிய நன்கொடையாளர்",
        last_donation: "கடைசி தானம் செய்த தேதி",
        create_account: "கணக்கை உருவாக்கு",
        hello: "வணக்கம்",
        dashboard_welcome: "இன்று உயிர்களைக் காப்பாற்றத் தயாரா?",
        credits: "மதிப்பெண்கள்",
        eligible_title: "தானம் செய்ய தகுதியுடையவர்",
        eligible_desc: "நீங்கள் இப்போது இரத்த தானம் செய்யலாம். உங்கள் உதவி தேவை!",
        recovery_title: "மீட்பு நிலையில்",
        recovery_desc: "நீங்கள் மீண்டும் தானம் செய்ய இன்னும்",
        days: "நாட்கள்",
        availability: "கிடைக்கும் தன்மை",
        ready: "தானம் செய்ய தயார்",
        ghost_mode_active: "கோஸ்ட் பயன்முறை செயலில் உள்ளது",
        post_sos: "SOS எச்சரிக்கையை இடுகையிடவும்",
        confirm_donation: "வெற்றிகரமான தானத்தை உறுதிப்படுத்தவும்",
        sos_alerts: "SOS எச்சரிக்கைகள்",
        search_location: "இடத்தின் மூலம் தேடுங்கள்...",
        all_blood: "அனைத்து இரத்த வகைகளும்",
        no_alerts: "செயலில் உள்ள SOS எச்சரிக்கைகள் எதுவும் இல்லை.",
        network: "நெட்வொர்க்",
        search_network: "பெயர் அல்லது இரத்த வகை மூலம் தேடுங்கள்...",
        leaderboard: "தலைமைப் பலகை",
        top_lifesaver: "சிறந்த உயிர்காப்பாளர்",
        leaderboard_desc: "மொத்த தான மதிப்பெண்களின் அடிப்படையில்",
        edit_profile: "சுயவிவரத்தைத் திருத்து",
        settings: "பொது அமைப்புகள்",
        support: "தானம் / ஆதரவு",
        logout: "வெளியேறு",
        identity_reveal: "அடையாள வெளிப்பாடு",
        identity_reveal_desc: "SOS எச்சரிக்கைகளில் உங்கள் தொலைபேசி எண்ணைக் காட்டு",
        language: "மொழித் தேர்வு",
        appearance: "தோற்றம் / தீம்",
        light: "ஒளி",
        dark: "இருள்",
        system: "கணினி",
        support_desc: "இரத்த தான அறக்கட்டளை செயல்பாடுகளுக்கு நிதி உதவுகிறது.",
        upi_id: "UPI ஐடி",
        copy: "நகலெடு",
        support_footer: "ஒவ்வொரு பங்களிப்பும் நெட்வொர்க்கைப் பராமரிக்கவும் அதிக உயிர்களைக் காப்பாற்றவும் உதவுகிறது.",
        save_changes: "மாற்றங்களைச் சேமி",
        hospital_name: "மருத்துவமனை பெயர்",
        urgency: "அவசர நிலை",
        high: "அதிகம்",
        medium: "நடுத்தரம்",
        low: "குறைவு",
        contact_number: "தொடர்பு எண்",
        location: "இடம் / நகரம்",
        post_alert: "எச்சரிக்கையை இடுகையிடவும்",
        sos_form_desc: "அவசர இரத்தத் தேவைக்கான விவரங்களை நிரப்பவும்.",
        nav_dashboard: "டாஷ்போர்டு",
        nav_network: "நெட்வொர்க்",
        nav_sos: "SOS",
        nav_leaderboard: "தலைமைப் பலகை",
        nav_profile: "சுயவிவரம்",
        update_donation_date: "தானம் செய்த தேதியை புதுப்பிக்கவும்",
        confirm_delete: "இந்த SOS எச்சரிக்கையை நீக்க விரும்புகிறீர்களா?",
        delete: "நீக்கு",
        cancel: "ரத்து செய்",
        call: "அழை",
        share: "பகிர்",
        copied: "நகலெடுக்கப்பட்டது!",
        age_error: "பதிவு செய்ய உங்களுக்கு 18+ வயது இருக்க வேண்டும்.",
        donation_success: "தானம் பதிவு செய்யப்பட்டது! +10 மதிப்பெண்கள் கிடைத்தன.",
        profile_updated: "சுயவிவரம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது.",
        sos_posted: "SOS எச்சரிக்கை வெற்றிகரமாக இடுகையிடப்பட்டது.",
        not_available: "இப்போது கிடைக்கவில்லை",
        ghost_mode_error: "கோஸ்ட் பயன்முறையில் இருக்கும்போது உங்களால் தானம் செய்ய முடியாது.",
        follow: "பின்தொடரவும்",
        following: "பின்தொடர்கிறோம்",
        chat: "அரட்டை",
        chat_placeholder: "செய்தியை தட்டச்சு செய்யவும்..."
    },
    hi: {
        welcome_subtitle: "स्मार्ट आपातकालीन रक्तदान प्रणाली",
        get_started: "साइन इन / साइन अप",
        back: "पीछे",
        auth_title: "सत्यापन",
        auth_subtitle: "जारी रखने के लिए अपना आधार नंबर दर्ज करें",
        aadhaar_label: "आधार नंबर",
        aadhaar_error: "अमान्य आधार नंबर (12 अंक आवश्यक)",
        generate_otp: "ओटीपी जेनरेट करें",
        otp_label: "6-अंकीय ओटीपी दर्ज करें",
        otp_hint: "परीक्षण के लिए 123456 का उपयोग करें",
        verify: "सत्यापित करें और जारी रखें",
        signup_title: "प्रोफ़ाइल बनाएं",
        signup_subtitle: "हमारे जीवनरक्षक समुदाय में शामिल हों",
        full_name: "पूरा नाम",
        phone: "फ़ोन नंबर",
        email: "ईमेल पता",
        blood_group: "रक्त समूह",
        city: "शहर (जिला)",
        dob: "जन्म तिथि",
        gender: "लिंग",
        male: "पुरुष",
        female: "महिला",
        other: "अन्य",
        new_donor: "मैं एक नया दाता हूँ",
        last_donation: "पिछली दान तिथि",
        create_account: "खाता बनाएं",
        hello: "नमस्ते",
        dashboard_welcome: "आज जीवन बचाने के लिए तैयार हैं?",
        credits: "क्रेडिट",
        eligible_title: "दान करने के लिए पात्र",
        eligible_desc: "आप अभी रक्तदान कर सकते हैं। आपकी मदद की ज़रूरत है!",
        recovery_title: "रिकवरी में",
        recovery_desc: "आप फिर से दान कर सकते हैं",
        days: "दिनों में",
        availability: "उपलब्धता",
        ready: "दान के लिए तैयार",
        ghost_mode_active: "घोस्ट मोड सक्रिय",
        post_sos: "एसओएस अलर्ट पोस्ट करें",
        confirm_donation: "सफल दान की पुष्टि करें",
        sos_alerts: "एसओएस अलर्ट",
        search_location: "स्थान के आधार पर खोजें...",
        all_blood: "सभी रक्त समूह",
        no_alerts: "कोई सक्रिय एसओएस अलर्ट नहीं मिला।",
        network: "नेटवर्क",
        search_network: "नाम या रक्त समूह द्वारा खोजें...",
        leaderboard: "लीडरबोर्ड",
        top_lifesaver: "शीर्ष जीवनरक्षक",
        leaderboard_desc: "कुल दान क्रेडिट द्वारा रैंक किया गया",
        edit_profile: "प्रोफ़ाइल संपादित करें",
        settings: "सामान्य सेटिंग्स",
        support: "दान / सहायता",
        logout: "लॉगआउट",
        identity_reveal: "पहचान प्रकटीकरण",
        identity_reveal_desc: "एसओएस अलर्ट में अपना फ़ोन नंबर दिखाएं",
        language: "भाषा चयन",
        appearance: "दिखावट / थीम",
        light: "हल्का",
        dark: "गहरा",
        system: "सिस्टम",
        support_desc: "धन रक्तदान ट्रस्ट संचालन का समर्थन करता है।",
        upi_id: "यूपीआई आईडी",
        copy: "कॉपी",
        support_footer: "प्रत्येक योगदान हमें नेटवर्क बनाए रखने और अधिक जीवन बचाने में मदद करता है।",
        save_changes: "परिवर्तन सहेजें",
        hospital_name: "अस्पताल का नाम",
        urgency: "तात्कालिकता स्तर",
        high: "उच्च",
        medium: "मध्यम",
        low: "कम",
        contact_number: "संपर्क नंबर",
        location: "स्थान / शहर",
        post_alert: "अलर्ट पोस्ट करें",
        sos_form_desc: "आपातकालीन रक्त आवश्यकता के लिए विवरण भरें।",
        nav_dashboard: "डैशबोर्ड",
        nav_network: "नेटवर्क",
        nav_sos: "एसओएस",
        nav_leaderboard: "लीडरबोर्ड",
        nav_profile: "प्रोफ़ाइल",
        update_donation_date: "दान तिथि अपडेट करें",
        confirm_delete: "क्या आप वाकई इस एसओएस अलर्ट को हटाना चाहते हैं?",
        delete: "हटाएं",
        cancel: "रद्द करें",
        call: "कॉल",
        share: "साझा करें",
        copied: "कॉपी किया गया!",
        age_error: "पंजीकरण के लिए आपकी आयु 18+ होनी चाहिए।",
        donation_success: "दान दर्ज किया गया! +10 क्रेडिट अर्जित किए।",
        profile_updated: "प्रोफ़ाइल सफलतापूर्वक अपडेट की गई।",
        sos_posted: "एसओएस अलर्ट सफलतापूर्वक पोस्ट किया गया।",
        not_available: "अभी उपलब्ध नहीं",
        ghost_mode_error: "घोस्ट मोड में आप दान नहीं कर सकते।",
        follow: "फॉलो करें",
        following: "फॉलो कर रहे हैं",
        chat: "चैट",
        chat_placeholder: "संदेश लिखें..."
    },
    ml: {
        welcome_subtitle: "സ്മാർട്ട് എമർജൻസി രക്തദാന സംവിധാനം",
        get_started: "സൈൻ ഇൻ / സൈൻ അപ്പ്",
        back: "മടങ്ങുക",
        auth_title: "വെриഫിക്കേഷൻ",
        auth_subtitle: "തുടരുന്നതിന് നിങ്ങളുടെ ആധാർ നമ്പർ നൽകുക",
        aadhaar_label: "ആധാർ നമ്പർ",
        aadhaar_error: "അസാധുവായ ആധാർ നമ്പർ (12 അക്കങ്ങൾ ആവശ്യമാണ്)",
        generate_otp: "ഒടിപി സൃഷ്ടിക്കുക",
        otp_label: "6 അക്ക ഒടിപി നൽകുക",
        otp_hint: "പരിശോധനയ്ക്കായി 123456 ഉപയോഗിക്കുക",
        verify: "പരിശോധിക്കുക & തുടരുക",
        signup_title: "പ്രൊഫൈൽ സൃഷ്ടിക്കുക",
        signup_subtitle: "ഞങ്ങളുടെ ജീവൻരക്ഷാ കമ്മ്യൂണിറ്റിയിൽ ചേരുക",
        full_name: "പൂർണ്ണനാമം",
        phone: "ഫോൺ നമ്പർ",
        email: "ഇമെയിൽ വിലാസം",
        blood_group: "രക്തഗ്രൂപ്പ്",
        city: "നഗരം (ജില്ല)",
        dob: "ജനനത്തീയതി",
        gender: "ലിംഗഭേദം",
        male: "പുരുഷൻ",
        female: "സ്ത്രീ",
        other: "മറ്റുള്ളവ",
        new_donor: "ഞാൻ ഒരു പുതിയ ദാതാവാണ്",
        last_donation: "അവസാനമായി ദാനം ചെയ്ത തീയതി",
        create_account: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
        hello: "ഹലോ",
        dashboard_welcome: "ഇന്ന് ജീവൻ രക്ഷിക്കാൻ തയ്യാറാണോ?",
        credits: "ക്രെഡിറ്റുകൾ",
        eligible_title: "ദാനം ചെയ്യാൻ യോഗ്യതയുള്ളവർ",
        eligible_desc: "നിങ്ങൾക്ക് ഇപ്പോൾ രക്തം ദാനം ചെയ്യാം. നിങ്ങളുടെ സഹായം ആവശ്യമാണ്!",
        recovery_title: "വിശ്രമത്തിൽ",
        recovery_desc: "നിങ്ങൾക്ക് വീണ്ടും ദാനം ചെയ്യാം",
        days: "ദിവസങ്ങളിൽ",
        availability: "ലഭ്യത",
        ready: "ദാനം ചെയ്യാൻ തയ്യാറാണ്",
        ghost_mode_active: "ഗോസ്റ്റ് മോഡ് സജീവമാണ്",
        post_sos: "SOS അലേർട്ട് പോസ്റ്റ് ചെയ്യുക",
        confirm_donation: "വിജയകരമായ രക്തദാനം സ്ഥിരീകരിക്കുക",
        sos_alerts: "SOS അലേർട്ടുകൾ",
        search_location: "സ്ഥലം അനുസരിച്ച് തിരയുക...",
        all_blood: "എല്ലാ രക്തഗ്രൂപ്പുകളും",
        no_alerts: "സജീവമായ SOS അലേർട്ടുകളൊന്നും കണ്ടെത്തിയില്ല.",
        network: "നെറ്റ്‌വർക്ക്",
        search_network: "പേര് അല്ലെങ്കിൽ രക്തഗ്രൂപ്പ് ഉപയോഗിച്ച് തിരയുക...",
        leaderboard: "ലീഡർബോർഡ്",
        top_lifesaver: "ടോപ്പ് ലൈഫ് സേവർ",
        leaderboard_desc: "ആകെ രക്തദാന ക്രെഡിറ്റുകൾ അനുസരിച്ച് റാങ്ക് ചെയ്തു",
        edit_profile: "പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക",
        settings: "പൊതുവായ ക്രമീകരണങ്ങൾ",
        support: "ദാനം ചെയ്യുക / പിന്തുണയ്ക്കുക",
        logout: "ലോഗൗട്ട്",
        identity_reveal: "തിരിച്ചറിയൽ വെളിപ്പെടുത്തൽ",
        identity_reveal_desc: "SOS അലേർട്ടുകളിൽ നിങ്ങളുടെ ഫോൺ നമ്പർ കാണിക്കുക",
        language: "ഭാഷ തിരഞ്ഞെടുക്കൽ",
        appearance: "രൂപം / തീം",
        light: "ലൈറ്റ്",
        dark: "ഡാർക്ക്",
        system: "സിസ്റ്റം",
        support_desc: "ഫണ്ടുകൾ രക്തദാന ട്രസ്റ്റ് പ്രവർത്തനങ്ങളെ സഹായിക്കുന്നു.",
        upi_id: "യുപിഐ ഐഡി",
        copy: "കോപ്പി",
        support_footer: "ഓരോ സംഭാവനയും നെറ്റ്‌വർക്ക് നിലനിർത്താനും കൂടുതൽ ജീവൻ രക്ഷിക്കാനും ഞങ്ങളെ സഹായിക്കുന്നു.",
        save_changes: "മാറ്റങ്ങൾ സംരക്ഷിക്കുക",
        hospital_name: "ആശുപത്രിയുടെ പേര്",
        urgency: "അടിയന്തിരാവസ്ഥ",
        high: "ഹൈ",
        medium: "മീഡിയം",
        low: "ലോ",
        contact_number: "ബന്ധപ്പെടാനുള്ള നമ്പർ",
        location: "സ്ഥലം / നഗരം",
        post_alert: "അലേർട്ട് പോസ്റ്റ് ചെയ്യുക",
        sos_form_desc: "അടിയന്തിര രക്ത ആവശ്യകതയ്ക്കായി വിവരങ്ങൾ പൂരിപ്പിക്കുക.",
        nav_dashboard: "ഡാഷ്‌ബോർഡ്",
        nav_network: "നെറ്റ്‌വർക്ക്",
        nav_sos: "SOS അലേർട്ടുകൾ",
        nav_leaderboard: "ലീഡർബോർഡ്",
        nav_profile: "പ്രൊഫൈൽ",
        update_donation_date: "ദാന തീയതി അപ്‌ഡേറ്റ് ചെയ്യുക",
        confirm_delete: "ഈ SOS അലേർട്ട് ഇല്ലാതാക്കണമെന്ന് നിങ്ങൾക്ക് ഉറപ്പാണോ?",
        delete: "ഇല്ലാതാക്കുക",
        cancel: "റദ്ദാക്കുക",
        call: "വിളിക്കുക",
        share: "പങ്കിടുക",
        copied: "കോപ്പി ചെയ്തു!",
        age_error: "രജിസ്റ്റർ ചെയ്യുന്നതിന് നിങ്ങൾക്ക് 18+ വയസ്സുണ്ടായിരിക്കണം.",
        donation_success: "രക്തദാനം രേഖപ്പെടുത്തി! +10 ക്രെഡിറ്റുകൾ ലഭിച്ചു.",
        profile_updated: "പ്രൊഫൈൽ വിജയകരമായി അപ്‌ഡേറ്റ് ചെയ്തു.",
        sos_posted: "SOS അലേർട്ട് വിജയകരമായി പോസ്റ്റ് ചെയ്തു.",
        not_available: "ലഭ്യമല്ല",
        ghost_mode_error: "ഗോസ്റ്റ് മോഡിലായിരിക്കുമ്പോൾ നിങ്ങൾക്ക് ദാനം ചെയ്യാൻ കഴിയില്ല.",
        follow: "തുടരുക",
        following: "തുടരുന്നു",
        chat: "ചാറ്റ്",
        chat_placeholder: "സന്ദേശം ടൈപ്പ് ചെയ്യുക..."
    },
    te: {
        welcome_subtitle: "స్మార్ట్ ఎమర్జెన్సీ రక్తదాన వ్యవస్థ",
        get_started: "సైన్ ఇన్ / సైన్ అప్",
        back: "వెనక్కి",
        auth_title: "వెరిఫికేషన్",
        auth_subtitle: "కొనసాగించడానికి మీ ఆధార్ నంబర్‌ను నమోదు చేయండి",
        aadhaar_label: "ఆధార్ నంబర్",
        aadhaar_error: "చెల్లని ఆధార్ నంబర్ (12 అంకెలు అవసరం)",
        generate_otp: "OTP ని సృష్టించండి",
        otp_label: "6 అంకెల OTP ని నమోదు చేయండి",
        otp_hint: "పరీక్ష కోసం 123456 ఉపయోగించండి",
        verify: "ధృవీకరించండి & కొనసాగించండి",
        signup_title: "ప్రొఫైల్‌ను సృష్టించండి",
        signup_subtitle: "మా లైఫ్ సేవర్స్ కమ్యూనిటీలో చేరండి",
        full_name: "పూర్తి పేరు",
        phone: "ఫోన్ నంబర్",
        email: "ఈమెయిల్ చిరునామా",
        blood_group: "రక్త వర్గం",
        city: "నగరం (జిల్లా)",
        dob: "పుట్టిన తేదీ",
        gender: "లింగం",
        male: "పురుషుడు",
        female: "స్త్రీ",
        other: "ఇతర",
        new_donor: "నేను కొత్త దాతను",
        last_donation: "చివరి రక్తదాన తేదీ",
        create_account: "ఖాతాను సృష్టించండి",
        hello: "హలో",
        dashboard_welcome: "ఈరోజు ప్రాణాలను రక్షించడానికి సిద్ధంగా ఉన్నారా?",
        credits: "క్రెడిట్స్",
        eligible_title: "రక్తదానానికి అర్హులు",
        eligible_desc: "మీరు ఇప్పుడు రక్తదానం చేయవచ్చు. మీ సహాయం అవసరం!",
        recovery_title: "రికవరీలో ఉన్నారు",
        recovery_desc: "మీరు మళ్ళీ రక్తదానం చేయవచ్చు",
        days: "రోజుల్లో",
        availability: "అందుబాటులో ఉంది",
        ready: "రక్తదానానికి సిద్ధం",
        ghost_mode_active: "ఘోస్ట్ మోడ్ యాక్టివ్‌గా ఉంది",
        post_sos: "SOS అలర్ట్ పంపండి",
        confirm_donation: "విజయవంతమైన రక్తదానాన్ని ధృవీకరించండి",
        sos_alerts: "SOS అలర్ట్‌లు",
        search_location: "ప్రాంతం ద్వారా వెతకండి...",
        all_blood: "అన్ని రక్త వర్గాలు",
        no_alerts: "యాక్టివ్ SOS అలర్ట్‌లు ఏవీ లేవు.",
        network: "నెట్‌వర్క్",
        search_network: "పేరు లేదా రక్త వర్గం ద్వారా వెతకండి...",
        leaderboard: "లీడర్‌బోర్డ్",
        top_lifesaver: "టాప్ లైఫ్ సేవర్",
        leaderboard_desc: "మొత్తం రక్తదాన క్రెడిట్స్ ఆధారంగా",
        edit_profile: "ప్రొఫైల్‌ను సవరించండి",
        settings: "సాధారణ సెట్టింగ్‌లు",
        support: "దానం / మద్దతు",
        logout: "లాగ్ అవుట్",
        identity_reveal: "గుర్తింపు వెల్లడి",
        identity_reveal_desc: "SOS అలర్ట్‌లలో మీ ఫోన్ నంబర్‌ను చూపండి",
        language: "భాష ఎంపిక",
        appearance: "అピアరెన్స్ / థీమ్",
        light: "లైట్",
        dark: "డార్క్",
        system: "సిస్టమ్",
        support_desc: "నిధులు రక్తదాన ట్రస్ట్ కార్యకలాపాలకు మద్దతు ఇస్తాయి.",
        upi_id: "UPI ID",
        copy: "కాపీ",
        support_footer: "ప్రతి విరాళం నెట్‌వర్క్‌ను నిర్వహించడానికి మరియు మరిన్ని ప్రాణాలను రక్షించడానికి మాకు సహాయపడుతుంది.",
        save_changes: "మార్పులను సేవ్ చేయండి",
        hospital_name: "ఆసుపత్రి పేరు",
        urgency: "అత్యవసర స్థాయి",
        high: "ఎక్కువ",
        medium: "మధ్యస్థం",
        low: "తక్కువ",
        contact_number: "సంప్రదింపు నంబర్",
        location: "ప్రాంతం / నగరం",
        post_alert: "అలర్ట్ పంపండి",
        sos_form_desc: "అత్యవసర రక్త అవసరం కోసం వివరాలను నింపండి.",
        nav_dashboard: "డ్యాష్‌బోర్డ్",
        nav_network: "నెట్‌వర్క్",
        nav_sos: "SOS అలర్ట్‌లు",
        nav_leaderboard: "లీడర్‌బోర్డ్",
        nav_profile: "ప్రొఫైల్",
        update_donation_date: "రక్తదాన తేదీని అప్‌డేట్ చేయండి",
        confirm_delete: "మీరు ఖచ్చితంగా ఈ SOS అలర్ట్‌ను తొలగించాలనుకుంటున్నారా?",
        delete: "తొలగించు",
        cancel: "రద్దు చేయి",
        call: "కాల్",
        share: "షేర్",
        copied: "కాపీ చేయబడింది!",
        age_error: "నమోదు చేసుకోవడానికి మీకు 18+ ఏళ్లు ఉండాలి.",
        donation_success: "రక్తదానం నమోదు చేయబడింది! +10 క్రెడిట్స్ లభించాయి.",
        profile_updated: "ప్రొఫైల్ విజయవంతంగా అప్‌డేట్ చేయబడింది.",
        sos_posted: "SOS అలర్ట్ విజయవంతంగా పంపబడింది.",
        not_available: "అందుబాటులో లేదు",
        ghost_mode_error: "ఘోస్ట్ మోడ్‌లో ఉన్నప్పుడు మీరు రక్తదానం చేయలేరు.",
        follow: "ఫాలో",
        following: "ఫాలో అవుతున్నారు",
        chat: "చాట్",
        chat_placeholder: "సందేశాన్ని టైప్ చేయండి..."
    }
};

// --- State Management ---
let state = {
    currentUser: JSON.parse(localStorage.getItem('lp_current_user')) || null,
    users: JSON.parse(localStorage.getItem('lp_users')) || [],
    sosAlerts: JSON.parse(localStorage.getItem('lp_sos')) || [],
    messages: JSON.parse(localStorage.getItem('lp_messages')) || {}, // { userId: [messages] }
    settings: JSON.parse(localStorage.getItem('lp_settings')) || {
        language: 'en',
        theme: 'system',
        identityReveal: false
    }
};

// Ensure following array exists
if (state.currentUser && !state.currentUser.following) {
    state.currentUser.following = [];
}
if (state.currentUser && !state.currentUser.id) {
    state.currentUser.id = 'me'; // Default ID for current user if missing
}

// --- Helper Functions ---
const saveToStorage = () => {
    localStorage.setItem('lp_users', JSON.stringify(state.users));
    localStorage.setItem('lp_sos', JSON.stringify(state.sosAlerts));
    localStorage.setItem('lp_settings', JSON.stringify(state.settings));
    localStorage.setItem('lp_messages', JSON.stringify(state.messages));
    if (state.currentUser) {
        localStorage.setItem('lp_current_user', JSON.stringify(state.currentUser));
    } else {
        localStorage.removeItem('lp_current_user');
    }
};

const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

const getRecoveryDays = (lastDonationDate) => {
    if (!lastDonationDate) return 0;
    const last = new Date(lastDonationDate);
    const today = new Date();
    const diffTime = today - last;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const remaining = 56 - diffDays;
    return remaining > 0 ? remaining : 0;
};

const getBadge = (credits) => {
    if (credits >= 200) return "LifeSaver Hero";
    if (credits >= 101) return "Gold";
    if (credits >= 51) return "Silver";
    return "Bronze";
};

const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
};

// --- UI Logic ---
const showPage = (pageId) => {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');
    window.scrollTo(0, 0);

    // Handle bottom nav visibility
    const authPages = ['page-welcome', 'page-auth', 'page-signup'];
    if (authPages.includes(pageId)) {
        document.getElementById('bottom-nav').classList.add('hidden');
    } else {
        document.getElementById('bottom-nav').classList.remove('hidden');
    }

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active', 'text-primary');
        item.classList.add('text-textSecondary');
        if (item.dataset.page === pageId.replace('page-', '')) {
            item.classList.add('active', 'text-primary');
            item.classList.remove('text-textSecondary');
        }
    });

    // Page specific initializations
    if (pageId === 'page-dashboard') renderDashboard();
    if (pageId === 'page-sos') renderSOS();
    if (pageId === 'page-network') renderNetwork();
    if (pageId === 'page-leaderboard') renderLeaderboard();
    if (pageId === 'page-profile') renderProfile();
    if (pageId === 'page-settings') renderSettings();
};

// --- Chat Logic ---
let activeChatUserId = null;

const openChat = (userId) => {
    const user = [...dummyUsers, ...state.users].find(u => String(u.id) === String(userId));
    if (!user) return;

    activeChatUserId = userId;
    const modal = document.getElementById('chat-modal');
    const name = user.fullName || user.name || "Unknown";
    const initial = name.charAt(0);
    const image = user.profileImage || user.image;

    document.getElementById('chat-user-name').textContent = name;
    const avatarImg = document.getElementById('chat-user-img');
    const avatarInitial = document.getElementById('chat-user-initial');

    if (image) {
        avatarImg.src = image;
        avatarImg.classList.remove('hidden');
        avatarInitial.classList.add('hidden');
    } else {
        avatarImg.classList.add('hidden');
        avatarInitial.textContent = initial;
        avatarInitial.classList.remove('hidden');
    }

    renderMessages(userId);

    modal.classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('chat-content').classList.remove('scale-95');
        document.getElementById('chat-content').classList.add('scale-100');
    }, 10);
};

const closeChat = () => {
    const modal = document.getElementById('chat-modal');
    document.getElementById('chat-content').classList.add('scale-95');
    document.getElementById('chat-content').classList.remove('scale-100');
    setTimeout(() => {
        modal.classList.add('hidden');
        activeChatUserId = null;
    }, 200);
};

const renderMessages = (userId) => {
    const container = document.getElementById('chat-messages');
    container.innerHTML = '';
    const chatKey = String(userId);
    const messages = state.messages[chatKey] || [];

    if (messages.length === 0) {
        container.innerHTML = `<div class="text-center text-textSecondary text-xs mt-10">No messages yet. Say hi!</div>`;
    }

    messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = `flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`;
        div.innerHTML = `
            <div class="${msg.sender === 'me' ? 'bg-primary text-white rounded-l-2xl rounded-tr-2xl' : 'bg-surface border border-border text-textMain rounded-r-2xl rounded-tl-2xl'} p-3 max-w-[80%] text-sm shadow-sm">
                ${msg.text}
                <div class="text-[9px] mt-1 opacity-70 text-right">${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
        `;
        container.appendChild(div);
    });

    container.scrollTop = container.scrollHeight;
};

const sendMessage = () => {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text || !activeChatUserId) return;

    const chatKey = String(activeChatUserId);
    if (!state.messages[chatKey]) state.messages[chatKey] = [];

    state.messages[chatKey].push({
        sender: 'me',
        text: text,
        timestamp: new Date().toISOString()
    });

    // Simulated reply
    setTimeout(() => {
        state.messages[chatKey].push({
            sender: activeChatUserId,
            text: `Thanks for reaching out! I'll get back to you soon.`,
            timestamp: new Date().toISOString()
        });
        if (activeChatUserId === chatKey) renderMessages(activeChatUserId);
        saveToStorage();
    }, 1500);

    input.value = '';
    renderMessages(activeChatUserId);
    saveToStorage();
};

const applyTranslations = () => {
    const lang = state.settings.language;
    const t = translations[lang] || translations.en;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (t[key]) el.placeholder = t[key];
    });
};

const applyTheme = () => {
    const theme = state.settings.theme;
    const html = document.documentElement;

    if (theme === 'system') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        html.setAttribute('data-theme', isDark ? 'dark' : 'light');
    } else {
        html.setAttribute('data-theme', theme);
    }
};

// --- Renderers ---
const renderDashboard = () => {
    let user = state.currentUser;
    // Demo mode fallback if no real user
    if (!user && (!state.users || state.users.length === 0)) {
        user = {
            fullName: 'Demo User',
            bloodGroup: 'O+',
            credits: 40,
            lastDonationDate: '2025-12-10',
            ghostMode: false
        };
    }
    document.getElementById('user-name').textContent = user.fullName;
    document.getElementById('dash-blood-group').textContent = user.bloodGroup;
    document.getElementById('dash-credits').textContent = user.credits;

    const badge = getBadge(user.credits);
    const badgeEl = document.getElementById('badge-container');
    badgeEl.textContent = badge;

    const recoveryDays = getRecoveryDays(user.lastDonationDate);
    const eligibleCard = document.getElementById('eligibility-card');
    const recoveryCard = document.getElementById('recovery-card');

    if (recoveryDays > 0) {
        eligibleCard.classList.add('hidden');
        recoveryCard.classList.remove('hidden');
        document.getElementById('recovery-days').textContent = recoveryDays;
    } else {
        eligibleCard.classList.remove('hidden');
        recoveryCard.classList.add('hidden');
    }

    const statusToggle = document.getElementById('toggle-status');
    const statusText = document.getElementById('status-text');
    const ghostInfo = document.getElementById('ghost-mode-info');

    statusToggle.checked = !user.ghostMode;
    statusText.textContent = user.ghostMode ? translations[state.settings.language].not_available : translations[state.settings.language].ready;
    statusText.className = user.ghostMode ? "text-xs text-primary font-medium" : "text-xs text-green-600 font-medium";

    if (user.ghostMode) {
        ghostInfo.classList.remove('hidden');
    } else {
        ghostInfo.classList.add('hidden');
    }
};

const renderSOS = () => {
    const list = document.getElementById('sos-list');
    const empty = document.getElementById('sos-empty');
    const searchLoc = document.getElementById('sos-search-location').value.toLowerCase();
    const filterBlood = document.getElementById('sos-filter-blood').value;
    const badgeCount = document.getElementById('sos-badge');

    list.innerHTML = '';

    const filtered = state.sosAlerts.filter(alert => {
        const matchLoc = alert.location.toLowerCase().includes(searchLoc);
        const matchBlood = filterBlood === 'all' || alert.bloodGroup === filterBlood;
        return matchLoc && matchBlood;
    });

    if (filtered.length === 0) {
        empty.classList.remove('hidden');
    } else {
        empty.classList.add('hidden');
        filtered.forEach(alert => {
            const isOwner = alert.userId === state.currentUser.aadhaar;
            const urgencyClass = `sos-card-${alert.urgency.toLowerCase()}`;
            const card = document.createElement('div');
            card.className = `bg-surface p-4 rounded-2xl shadow-sm border border-border ${urgencyClass} relative`;

            const showPhone = alert.identityReveal || isOwner;

            card.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <span class="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase">${alert.urgency}</span>
                        <h3 class="font-bold text-lg mt-1">${alert.bloodGroup} Required</h3>
                    </div>
                    <div class="text-right">
                        <p class="text-xs text-textSecondary">${formatDate(alert.timestamp)}</p>
                    </div>
                </div>
                <p class="text-sm font-medium mb-1">${alert.hospitalName}</p>
                <div class="flex items-center text-xs text-textSecondary mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    ${alert.location}
                </div>
                <div class="flex space-x-2">
                    ${showPhone ? `<a href="tel:${alert.contactNumber}" class="flex-1 bg-green-500 text-white py-2 rounded-xl text-xs font-bold text-center flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.474 5.474l.772-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        ${translations[state.settings.language].call}
                    </a>` : ''}
                    <button class="flex-1 bg-surface border border-border py-2 rounded-xl text-xs font-bold flex items-center justify-center btn-share-sos" data-id="${alert.id}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6.632l6.632-3.316m0 0a3 3 0 100-3.316 3 3 0 000 3.316m0 6.632a3 3 0 100 3.316 3 3 0 000-3.316" />
                        </svg>
                        ${translations[state.settings.language].share}
                    </button>
                    ${isOwner ? `<button class="w-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center btn-delete-sos" data-id="${alert.id}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>` : ''}
                </div>
            `;
            list.appendChild(card);
        });
    }

    // Update badge
    const matchingAlerts = state.sosAlerts.filter(a => a.bloodGroup === state.currentUser.bloodGroup && a.location.toLowerCase() === state.currentUser.city.toLowerCase());
    if (matchingAlerts.length > 0) {
        badgeCount.textContent = matchingAlerts.length;
        badgeCount.classList.remove('hidden');
    } else {
        badgeCount.classList.add('hidden');
    }
};

const renderNetwork = () => {
    const list = document.getElementById('network-list');
    const search = document.getElementById('network-search') ? document.getElementById('network-search').value.toLowerCase() : "";
    const filterBlood = document.getElementById('network-filter-blood') ? document.getElementById('network-filter-blood').value : 'all';
    list.innerHTML = '';

    const lang = state.settings.language;
    const t = translations[lang] || translations.en;

    // Use dummyUsers for network if state.users is mostly empty (for demo)
    const displayUsers = (state.users.length > 1) ? state.users : dummyUsers;

    let filtered = displayUsers.filter(u => {
        const name = (u.fullName || u.name || "").toLowerCase();
        const blood = u.bloodGroup;
        return name.includes(search) && (filterBlood === 'all' || blood === filterBlood);
    });

    filtered.forEach(user => {
        const isFollowing = state.currentUser?.following?.includes(String(user.id)) || false;
        const card = document.createElement('div');
        card.className = "bg-surface p-4 rounded-2xl border border-border flex items-center mb-3 animate-fade-in";
        const name = user.fullName || user.name || "Unknown";
        const initial = name.charAt(0);
        const image = user.profileImage || user.image;

        card.innerHTML = `
            ${image ? `<img src="${image}" alt="${name}" class="w-14 h-14 rounded-full mr-4 object-cover border-2 border-primary/10" />` :
                `<div class="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl mr-4">${initial}</div>`}
            <div class="flex-1 min-w-0">
                <h3 class="font-bold text-sm mb-0.5">${name} <span class="text-[10px] text-textSecondary ml-1 font-normal">${user.distance || 'nearby'}</span></h3>
                <div class="flex items-center flex-wrap gap-1 mb-1">
                    <span class="badge scale-75 origin-left">${user.bloodGroup}</span>
                    <span class="text-[10px] text-textSecondary">${user.city || user.location} &bull; ${user.connection || '1st'}</span>
                </div>
                <div class="text-[10px] text-textSecondary">${t.credits || 'Credits'}: <span class="font-bold text-primary">${user.credits}</span></div>
            </div>
            <div class="flex flex-col space-y-2 ml-2">
                <button class="btn-follow px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isFollowing ? 'bg-bg text-textSecondary border border-border' : 'bg-primary text-white shadow-sm'}" data-user-id="${user.id}">
                    ${isFollowing ? (t.following || 'Following') : (t.follow || 'Follow')}
                </button>
                <button class="btn-chat bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-xs font-bold" data-user-id="${user.id}">
                    ${t.chat || 'Chat'}
                </button>
            </div>
        `;
        list.appendChild(card);
    });

    // Add event listeners to buttons
    list.querySelectorAll('.btn-follow').forEach(btn => {
        btn.onclick = (e) => {
            const userId = String(btn.dataset.userId);
            if (!state.currentUser.following) state.currentUser.following = [];

            const index = state.currentUser.following.indexOf(userId);
            if (index > -1) {
                state.currentUser.following.splice(index, 1);
            } else {
                state.currentUser.following.push(userId);
            }
            saveToStorage();
            renderNetwork();
        };
    });

    list.querySelectorAll('.btn-chat').forEach(btn => {
        btn.onclick = () => {
            const userId = btn.dataset.userId;
            openChat(userId);
        };
    });
};

const renderLeaderboard = () => {
    const list = document.getElementById('leaderboard-list');
    const sorted = [...state.users].sort((a, b) => b.credits - a.credits);

    const lang = state.settings.language;
    const t = translations[lang] || translations.en;

    if (sorted.length > 0) {
        document.getElementById('top-user-name').textContent = sorted[0].fullName || sorted[0].name || "---";
    }

    list.innerHTML = '';
    sorted.forEach((user, index) => {
        const badge = getBadge(user.credits);
        const name = user.fullName || user.name || "Unknown";
        const initial = name.charAt(0);
        const image = user.profileImage || user.image;

        const item = document.createElement('div');
        item.className = "bg-surface p-4 rounded-2xl border border-border flex items-center mb-3 animate-fade-in";
        item.innerHTML = `
            <div class="w-8 font-bold text-textSecondary">${index + 1}</div>
            <div class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold mr-3 overflow-hidden border-2 border-primary/5">
                ${image ? `<img src="${image}" class="w-full h-full object-cover">` : `<span>${initial}</span>`}
            </div>
            <div class="flex-1 min-w-0">
                <h3 class="font-bold text-sm truncate">${name}</h3>
                <p class="text-[10px] text-primary font-bold uppercase tracking-wider">${badge}</p>
            </div>
            <div class="text-right">
                <p class="font-bold text-sm text-primary">${user.credits}</p>
                <p class="text-[8px] text-textSecondary uppercase">${t.credits || 'Credits'}</p>
            </div>
        `;
        list.appendChild(item);
    });
};

const renderProfile = () => {
    let user = state.currentUser;
    // Demo mode fallback if no real user
    if (!user && (!state.users || state.users.length === 0)) {
        user = {
            fullName: 'Demo User',
            email: 'demo@lifepulse.com',
            lastDonationDate: '2025-12-10',
            profileImage: null
        };
    }
    document.getElementById('profile-name').textContent = user.fullName;
    document.getElementById('profile-email').textContent = user.email;
    document.getElementById('profile-last-donation').textContent = formatDate(user.lastDonationDate);
    if (user.profileImage) {
        document.getElementById('profile-img-preview').src = user.profileImage;
    }
};

const renderSettings = () => {
    document.getElementById('toggle-identity').checked = state.settings.identityReveal;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        const check = btn.querySelector('span');
        if (btn.dataset.lang === state.settings.language) {
            btn.classList.add('border-primary', 'bg-primary/5');
            check.classList.remove('hidden');
        } else {
            btn.classList.remove('border-primary', 'bg-primary/5');
            check.classList.add('hidden');
        }
    });

    document.querySelectorAll('.theme-btn').forEach(btn => {
        if (btn.dataset.themeVal === state.settings.theme) {
            btn.classList.add('bg-primary', 'text-white', 'border-primary');
        } else {
            btn.classList.remove('bg-primary', 'text-white', 'border-primary');
        }
    });
};

// --- Modal System ---
const showModal = (content) => {
    const overlay = document.getElementById('modal-overlay');
    const container = document.getElementById('modal-content');
    container.innerHTML = content;
    overlay.classList.remove('hidden');
    setTimeout(() => container.classList.remove('scale-95'), 10);
};

const hideModal = () => {
    const overlay = document.getElementById('modal-overlay');
    const container = document.getElementById('modal-content');
    container.classList.add('scale-95');
    setTimeout(() => overlay.classList.add('hidden'), 200);
};

// --- Event Handlers ---
const initEvents = () => {
    // Welcome
    document.getElementById('btn-get-started').onclick = () => showPage('page-auth');

    // Auth
    document.getElementById('btn-generate-otp').onclick = () => {
        const input = document.getElementById('input-aadhaar');
        const aadhaar = input.value.replace(/\s/g, ''); // Strip spaces
        if (aadhaar.length === 12 && /^\d+$/.test(aadhaar)) {
            document.getElementById('aadhaar-error').classList.add('hidden');
            document.getElementById('otp-section').classList.remove('hidden');
            document.getElementById('btn-generate-otp').classList.add('hidden');
        } else {
            document.getElementById('aadhaar-error').classList.remove('hidden');
        }
    };

    document.getElementById('btn-verify-otp').onclick = () => {
        const otp = document.getElementById('input-otp').value;
        const aadhaar = document.getElementById('input-aadhaar').value.replace(/\s/g, '');
        if (otp === '123456') {
            const existingUser = state.users.find(u => u.aadhaar === aadhaar);
            if (existingUser) {
                state.currentUser = existingUser;
                saveToStorage();
                showPage('page-dashboard');
            } else {
                showPage('page-signup');
            }
        } else {
            alert("Invalid OTP. Use 123456");
        }
    };

    // Signup
    document.getElementById('check-new-donor').onchange = (e) => {
        document.getElementById('last-donation-container').style.display = e.target.checked ? 'none' : 'block';
    };

    document.getElementById('form-signup').onsubmit = (e) => {
        e.preventDefault();
        try {
            const formData = new FormData(e.target);
            const aadhaar = document.getElementById('input-aadhaar').value;

            const age = calculateAge(formData.get('dob'));
            if (age < 18) {
                alert(translations[state.settings.language].age_error);
                return;
            }

            const id = generateId();
            const newUser = {
                id,
                aadhaar,
                fullName: formData.get('fullName'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                bloodGroup: formData.get('bloodGroup'),
                city: formData.get('city'),
                dob: formData.get('dob'),
                gender: formData.get('gender'),
                lastDonationDate: formData.get('lastDonationDate') || null,
                credits: 0,
                ghostMode: false,
                profileImage: null
            };

            state.users.push(newUser);
            state.currentUser = newUser;
            saveToStorage();
            showPage('page-dashboard');
        } catch (error) {
            console.error("Signup error:", error);
            alert("Something went wrong. Please try again.");
        }
    };

    // Dashboard
    document.getElementById('toggle-status').onchange = (e) => {
        state.currentUser.ghostMode = !e.target.checked;
        saveToStorage();
        renderDashboard();
    };

    document.getElementById('btn-simulate-donation').onclick = () => {
        const user = state.currentUser || { ghostMode: false, credits: 0 };
        if (user.ghostMode) {
            alert(translations[state.settings.language].ghost_mode_error || "You cannot donate while in Ghost Mode.");
            return;
        }
        user.credits += 10;
        user.lastDonationDate = new Date().toISOString().split('T')[0];

        if (state.currentUser) {
            saveToStorage();
        }
        renderDashboard();
        alert(translations[state.settings.language].donation_success);
    };

    document.getElementById('btn-post-sos').onclick = () => showPage('page-post-sos');

    // SOS
    document.getElementById('sos-search-location').oninput = renderSOS;
    document.getElementById('sos-filter-blood').onchange = renderSOS;

    document.getElementById('form-sos').onsubmit = (e) => {
        e.preventDefault();
        if (!state.currentUser) {
            alert("Please sign in to post an alert.");
            showPage('page-welcome');
            return;
        }
        const formData = new FormData(e.target);
        const newSOS = {
            id: Date.now(),
            userId: state.currentUser.aadhaar || 'demo-aadhaar',
            bloodGroup: formData.get('bloodGroup'),
            hospitalName: formData.get('hospitalName'),
            urgency: formData.get('urgency'),
            contactNumber: formData.get('contactNumber'),
            location: formData.get('location'),
            timestamp: new Date().toISOString(),
            identityReveal: state.settings.identityReveal
        };
        state.sosAlerts.unshift(newSOS);
        saveToStorage();
        showPage('page-sos');
        e.target.reset();
        alert(translations[state.settings.language].sos_posted);
    };

    // SOS Actions (Delegation)
    document.getElementById('sos-list').onclick = (e) => {
        const deleteBtn = e.target.closest('.btn-delete-sos');
        if (deleteBtn) {
            const id = parseInt(deleteBtn.dataset.id);
            const t = translations[state.settings.language];
            showModal(`
                <h3 class="text-xl font-bold mb-4">${t.confirm_delete}</h3>
                <div class="flex space-x-3">
                    <button id="confirm-delete-btn" class="flex-1 bg-primary text-white py-3 rounded-2xl font-bold">${t.delete}</button>
                    <button onclick="hideModal()" class="flex-1 bg-bg border border-border py-3 rounded-2xl font-bold">${t.cancel}</button>
                </div>
            `);
            document.getElementById('confirm-delete-btn').onclick = () => {
                state.sosAlerts = state.sosAlerts.filter(a => a.id !== id);
                saveToStorage();
                renderSOS();
                hideModal();
            };
        }

        const shareBtn = e.target.closest('.btn-share-sos');
        if (shareBtn) {
            const id = parseInt(shareBtn.dataset.id);
            const alert = state.sosAlerts.find(a => a.id === id);
            const text = `LifePulse SOS: ${alert.bloodGroup} required at ${alert.hospitalName}, ${alert.location}. Contact: ${alert.contactNumber}`;

            if (navigator.share) {
                navigator.share({ title: 'LifePulse SOS', text: text });
            } else {
                navigator.clipboard.writeText(text);
                alert(translations[state.settings.language].copied);
            }
        }
    };

    // Network
    document.getElementById('network-search').oninput = renderNetwork;

    // Profile
    document.getElementById('btn-edit-profile').onclick = () => {
        const form = document.getElementById('form-edit-profile');
        form.fullName.value = state.currentUser.fullName;
        form.email.value = state.currentUser.email;
        form.city.value = state.currentUser.city;
        form.gender.value = state.currentUser.gender;
        showPage('page-edit-profile');
    };

    document.getElementById('form-edit-profile').onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        state.currentUser.fullName = formData.get('fullName');
        state.currentUser.email = formData.get('email');
        state.currentUser.city = formData.get('city');
        state.currentUser.gender = formData.get('gender');

        // Update in users list too
        const idx = state.users.findIndex(u => u.aadhaar === state.currentUser.aadhaar);
        state.users[idx] = state.currentUser;

        saveToStorage();
        showPage('page-profile');
        alert(translations[state.settings.language].profile_updated);
    };

    document.getElementById('profile-img-input').onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                state.currentUser.profileImage = event.target.result;
                document.getElementById('profile-img-preview').src = event.target.result;
                saveToStorage();
            };
            reader.readAsDataURL(file);
        }
    };

    document.getElementById('btn-update-donation-date').onclick = () => {
        const t = translations[state.settings.language];
        showModal(`
            <h3 class="text-xl font-bold mb-4">${t.update_donation_date}</h3>
            <input type="date" id="new-donation-date" class="w-full p-4 bg-bg border border-border rounded-2xl mb-6 outline-none">
            <div class="flex space-x-3">
                <button id="save-donation-date-btn" class="flex-1 bg-primary text-white py-3 rounded-2xl font-bold">${t.save_changes}</button>
                <button onclick="hideModal()" class="flex-1 bg-bg border border-border py-3 rounded-2xl font-bold">${t.cancel}</button>
            </div>
        `);
        document.getElementById('save-donation-date-btn').onclick = () => {
            const date = document.getElementById('new-donation-date').value;
            if (date) {
                state.currentUser.lastDonationDate = date;
                saveToStorage();
                renderProfile();
                hideModal();
            }
        };
    };

    document.getElementById('btn-settings').onclick = () => showPage('page-settings');
    document.getElementById('btn-support').onclick = () => showPage('page-support');
    document.getElementById('btn-logout').onclick = () => {
        state.currentUser = null;
        saveToStorage();
        showPage('page-welcome');
    };

    // Settings
    document.getElementById('toggle-identity').onchange = (e) => {
        state.settings.identityReveal = e.target.checked;
        saveToStorage();
    };

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.onclick = () => {
            state.settings.language = btn.dataset.lang;
            saveToStorage();
            applyTranslations();
            renderSettings();
        };
    });

    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.onclick = () => {
            state.settings.theme = btn.dataset.themeVal;
            saveToStorage();
            applyTheme();
            renderSettings();
        };
    });

    // Support
    document.getElementById('btn-copy-upi').onclick = () => {
        navigator.clipboard.writeText("lifepulse@upi");
        alert(translations[state.settings.language].copied);
    };

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.onclick = () => showPage(`page-${item.dataset.page}`);
    });

    document.querySelectorAll('.btn-back').forEach(btn => {
        btn.onclick = () => {
            const current = document.querySelector('.page:not(.hidden)').id;
            if (current === 'page-auth') showPage('page-welcome');
            else if (current === 'page-settings' || current === 'page-support' || current === 'page-edit-profile') showPage('page-profile');
            else if (current === 'page-post-sos') showPage('page-dashboard');
        };
    });

    // Chat Modal
    document.getElementById('close-chat').onclick = closeChat;
    document.getElementById('btn-send-chat').onclick = sendMessage;
    document.getElementById('chat-input').onkeypress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };
};

// --- Initialization ---
const enableDummyMode = () => {
    // Populate with demo data if empty
    if (state.users.length === 0) {
        state.users = [...dummyUsers];
    }

    // Set a demo user as current if none exists, so dashboard works
    if (!state.currentUser) {
        state.currentUser = {
            fullName: 'Demo User',
            aadhaar: '000000000000',
            bloodGroup: 'O+',
            credits: 45,
            lastDonationDate: '2024-01-15',
            ghostMode: false,
            email: 'demo@lifepulse.org',
            city: 'Chennai'
        };
    }

    renderNetwork();
    renderLeaderboard();
};

const init = () => {
    // Load current user from storage
    const savedUser = localStorage.getItem('lp_current_user');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
    }

    // Apply initial settings
    applyTranslations();
    applyTheme();

    // Demo mode logic
    if (!state.users || state.users.length === 0) {
        enableDummyMode();
    }

    // Initialize events
    initEvents();

    // Show initial page
    if (state.currentUser) {
        showPage('page-dashboard');
    } else {
        showPage('page-welcome');
    }

    // Handle system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (state.settings.theme === 'system') applyTheme();
    });
};

// Run app
document.addEventListener('DOMContentLoaded', init);
