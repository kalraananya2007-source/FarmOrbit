import { createContext, useContext, useState, useEffect } from "react";

const translations = {
  // ==================== ENGLISH ====================
  en: {
    home: "Home",
    farmer: "Farmer",
    weather: "Weather",
    marketplace: "Marketplace",
    profile: "Profile",
    login: "Login",
    register: "Register",

    welcome: "Welcome to FarmOrbit",

    homeDescription:
      "FarmOrbit is a simple platform that helps farmers manage their farming activities and connect with the right people, all in one place.",

    getStarted: "Get Started",

    whatWeOffer: "What FarmOrbit Offers",

    featuresSubtitle:
      "Some of the main features planned for the FarmOrbit platform.",
fullName: "Full Name",
enterFullName: "Enter your full name",
phoneNumber: "Phone Number",
enterPhoneNumber: "Enter your phone number",
iAmA: "I am a",
farmerRole: "Farmer",
buyerRole: "Buyer",
expertRole: "Agriculture Expert",
createPassword: "Create a password",
confirmPasswordLabel: "Confirm Password",
confirmYourPassword: "Confirm your password",
createAccountBtn: "Create Account",
joinFarmOrbitToday: "Join FarmOrbit today",
alreadyHaveAccount: "Already have an account?",
passwordsDontMatch: "Passwords do not match!",
invalidEmail: "Please enter a valid email address.",
registrationSuccessful: "Registration successful!",
    cropManagement: "Crop Management",

    cropManagementText:
      "Farmers can track their crops, sowing dates and expected harvest time.",

    marketplaceText:
      "Connect directly with buyers and sell produce at fair prices.",

    weatherUpdates: "Weather Updates",

    weatherText:
      "Get simple weather information to plan farming activities better.",
selectState: "Select State",
selectDistrict: "Select District",
selectALocation: "Select a location",
weatherStatus: "Weather Status",
farmingAdvice: "Farming Advice",
humidityLabel: "Humidity",
windLabel: "Wind",
rainChanceLabel: "Rain Chance",
forecast: "Forecast",

sunny: "Sunny",
cloudy: "Cloudy",
partlyCloudy: "Partly Cloudy",

yesterday: "Yesterday",
today: "Today",
tomorrow: "Tomorrow",

extremeWeather: "🔴 Extreme Weather",
moderateConditions: "🟡 Moderate Conditions",
normalWeather: "🟢 Normal Weather",

adviceHighRain: "🌧️ High chance of rain. Avoid unnecessary irrigation.",
adviceHighTemp: "🌱 High temperature. Make sure crops receive adequate water.",
adviceLowRain: "💧 Low chance of rain. Consider providing irrigation to crops.",
adviceModerate: "🌾 Weather conditions are moderate. Continue regular crop care.",
    farmerCommunity: "Farmer Community",

    farmerCommunityText:
      "A space for farmers to ask questions and share their experience.",

    cropRecommendation: "Crop Recommendation",

    whyFarmOrbit: "Why FarmOrbit?",

    aboutFarmOrbit:
      "Many farmers face problems like lack of proper crop information, difficulty finding fair-price buyers, and limited access to weather updates. FarmOrbit aims to solve these problems by bringing all these services together on one easy-to-use platform.",

    readyToExplore: "Ready to explore FarmOrbit?",

    joinCommunity:
      "Join us and be a part of a smarter farming community.",

    joinNow: "Join Now",

    selectLanguage: "Select Language",
    voiceStart: "Speak",
    voiceListening: "Listening... tap to stop",

    // ---- Login page ----
    welcomeBack: "Welcome Back",
    loginSubtitle: "Login to continue to FarmOrbit",
    emailAddress: "Email Address",
    enterEmail: "Enter your email",
    password: "Password",
    enterPassword: "Enter your password",
    showPassword: "Show",
    hidePassword: "Hide",
    rememberMe: "Remember me",
    forgotPassword: "Forgot Password?",
    loginButton: "Login",
    or: "or",
    dontHaveAccount: "Don't have an account?",
    createAccount: "Create Account",
    fillAllFields: "Please fill in all fields",
    loginSuccessful: "Login successful!",
    cropInformation: "Crop Information",
cropIntro: "Explore useful information about different crops to help farmers plan their cultivation.",
seasonLabel: "Season",
soilLabel: "Soil",
waterRequirementLabel: "Water Requirement",
growingDurationLabel: "Growing Duration",
farmingTipLabel: "💡 Farming Tip",

// Crop names
wheat: "Wheat",
rice: "Rice",
maize: "Maize",
cotton: "Cotton",
mustard: "Mustard",
onion: "Onion",
potato: "Potato",
tomato: "Tomato",

// Seasons
rabi: "Rabi",
kharif: "Kharif",
rabiKharif: "Rabi/Kharif",
kharifRabi: "Kharif/Rabi",

// Soil types
loamySoil: "Loamy Soil",
clayeySoil: "Clayey Soil",
wellDrainedSoil: "Well-drained Soil",
blackSoil: "Black Soil",
sandyLoam: "Sandy Loam",

// Water levels
waterLow: "Low",
waterModerate: "Moderate",
waterHigh: "High",

// Duration (numbers same, "days" translated)
duration90_120: "90-120 days",
duration100_150: "100-150 days",
duration110_140: "110-140 days",
duration120_150: "120-150 days",
duration160_180: "160-180 days",

// Tips (per crop)
wheatTip: "Maintain proper soil moisture and avoid excessive watering.",
riceTip: "Keep the field adequately moist, especially during the early growth stage.",
maizeTip: "Ensure good drainage and provide regular watering during dry periods.",
cottonTip: "Provide adequate sunlight and avoid waterlogging in the field.",
mustardTip: "Avoid excessive irrigation because mustard grows well with moderate moisture.",
onionTip: "Maintain regular watering and avoid waterlogging to protect the bulbs.",
potatoTip: "Use well-drained soil and keep the soil moisture consistent during growth.",
tomatoTip: "Provide good sunlight and support the plants as they grow.",
  },

  // ==================== HINDI ====================
  hi: {
    home: "होम",
    farmer: "किसान",
    weather: "मौसम",
    marketplace: "बाज़ार",
    profile: "प्रोफ़ाइल",
    login: "लॉगिन",
    register: "पंजीकरण",
selectState: "राज्य चुनें",
selectDistrict: "जिला चुनें",
selectALocation: "एक स्थान चुनें",
weatherStatus: "मौसम की स्थिति",
farmingAdvice: "खेती सलाह",
humidityLabel: "नमी",
windLabel: "हवा",
rainChanceLabel: "बारिश की संभावना",
forecast: "पूर्वानुमान",

sunny: "धूप",
cloudy: "बादल",
partlyCloudy: "आंशिक बादल",

yesterday: "कल (बीता)",
today: "आज",
tomorrow: "कल (आने वाला)",

extremeWeather: "🔴 अत्यधिक मौसम",
moderateConditions: "🟡 मध्यम स्थिति",
normalWeather: "🟢 सामान्य मौसम",
cropInformation: "फसल जानकारी",
cropIntro: "किसानों को अपनी खेती की योजना बनाने में मदद के लिए विभिन्न फसलों की उपयोगी जानकारी देखें।",
seasonLabel: "मौसम",
soilLabel: "मिट्टी",
waterRequirementLabel: "पानी की आवश्यकता",
growingDurationLabel: "उगने की अवधि",
farmingTipLabel: "💡 खेती सलाह",

wheat: "गेहूं",
rice: "चावल",
maize: "मक्का",
cotton: "कपास",
mustard: "सरसों",
onion: "प्याज़",
potato: "आलू",
tomato: "टमाटर",

rabi: "रबी",
kharif: "खरीफ",
rabiKharif: "रबी/खरीफ",
kharifRabi: "खरीफ/रबी",

loamySoil: "दोमट मिट्टी",
clayeySoil: "चिकनी मिट्टी",
wellDrainedSoil: "अच्छी जल निकासी वाली मिट्टी",
blackSoil: "काली मिट्टी",
sandyLoam: "बलुई दोमट मिट्टी",

waterLow: "कम",
waterModerate: "मध्यम",
waterHigh: "अधिक",

duration90_120: "90-120 दिन",
duration100_150: "100-150 दिन",
duration110_140: "110-140 दिन",
duration120_150: "120-150 दिन",
duration160_180: "160-180 दिन",

wheatTip: "उचित मिट्टी की नमी बनाए रखें और अत्यधिक पानी देने से बचें।",
riceTip: "खेत को पर्याप्त नम रखें, विशेष रूप से शुरुआती विकास चरण के दौरान।",
maizeTip: "अच्छी जल निकासी सुनिश्चित करें और सूखे दिनों में नियमित रूप से पानी दें।",
cottonTip: "पर्याप्त धूप प्रदान करें और खेत में जलभराव से बचें।",
mustardTip: "अत्यधिक सिंचाई से बचें क्योंकि सरसों मध्यम नमी में अच्छी तरह उगती है।",
onionTip: "बल्बों की सुरक्षा के लिए नियमित पानी दें और जलभराव से बचें।",
potatoTip: "अच्छी जल निकासी वाली मिट्टी का उपयोग करें और विकास के दौरान मिट्टी की नमी को स्थिर रखें।",
tomatoTip: "अच्छी धूप प्रदान करें और पौधों को बढ़ने पर सहारा दें।",

adviceHighRain: "🌧️ बारिश की अधिक संभावना। अनावश्यक सिंचाई से बचें।",
adviceHighTemp: "🌱 अधिक तापमान। सुनिश्चित करें कि फसलों को पर्याप्त पानी मिले।",
adviceLowRain: "💧 बारिश की कम संभावना। फसलों को सिंचाई देने पर विचार करें।",
adviceModerate: "🌾 मौसम की स्थिति सामान्य है। नियमित फसल देखभाल जारी रखें।",
    welcome: "FarmOrbit में आपका स्वागत है",

    homeDescription:
      "FarmOrbit एक सरल प्लेटफॉर्म है जो किसानों को अपनी खेती की गतिविधियों को प्रबंधित करने और सही लोगों से जुड़ने में मदद करता है।",

    getStarted: "शुरू करें",

    whatWeOffer: "FarmOrbit क्या प्रदान करता है",

    featuresSubtitle:
      "FarmOrbit प्लेटफॉर्म की कुछ मुख्य सुविधाएँ।",

    cropManagement: "फसल प्रबंधन",

    cropManagementText:
      "किसान अपनी फसलों, बुवाई की तारीख और संभावित कटाई के समय को ट्रैक कर सकते हैं।",

    marketplaceText:
      "खरीदारों से सीधे जुड़ें और अपनी उपज उचित कीमत पर बेचें।",

    weatherUpdates: "मौसम की जानकारी",
fullName: "पूरा नाम",
enterFullName: "अपना पूरा नाम दर्ज करें",
phoneNumber: "फ़ोन नंबर",
enterPhoneNumber: "अपना फ़ोन नंबर दर्ज करें",
iAmA: "मैं हूँ",
farmerRole: "किसान",
buyerRole: "खरीदार",
expertRole: "कृषि विशेषज्ञ",
createPassword: "पासवर्ड बनाएं",
confirmPasswordLabel: "पासवर्ड की पुष्टि करें",
confirmYourPassword: "अपने पासवर्ड की पुष्टि करें",
createAccountBtn: "खाता बनाएं",
joinFarmOrbitToday: "आज ही FarmOrbit से जुड़ें",
alreadyHaveAccount: "पहले से खाता है?",
passwordsDontMatch: "पासवर्ड मेल नहीं खाते!",
invalidEmail: "कृपया एक वैध ईमेल पता दर्ज करें।",
registrationSuccessful: "पंजीकरण सफल!",
    weatherText:
      "खेती की गतिविधियों की बेहतर योजना बनाने के लिए सरल मौसम की जानकारी प्राप्त करें।",

    farmerCommunity: "किसान समुदाय",

    farmerCommunityText:
      "किसानों के लिए सवाल पूछने और अपने अनुभव साझा करने की जगह।",

    cropRecommendation: "फसल सुझाव",

    whyFarmOrbit: "FarmOrbit क्यों?",

    aboutFarmOrbit:
      "कई किसानों को सही फसल की जानकारी की कमी, उचित कीमत वाले खरीदारों को खोजने में कठिनाई और मौसम की जानकारी तक सीमित पहुँच जैसी समस्याओं का सामना करना पड़ता है। FarmOrbit इन सभी सेवाओं को एक आसान प्लेटफॉर्म पर लाकर इन समस्याओं को हल करने का प्रयास करता है।",

    readyToExplore:
      "क्या आप FarmOrbit को एक्सप्लोर करने के लिए तैयार हैं?",

    joinCommunity:
      "हमसे जुड़ें और एक बेहतर खेती करने वाले समुदाय का हिस्सा बनें।",

    joinNow: "अभी जुड़ें",

    selectLanguage: "भाषा चुनें",
    voiceStart: "बोलें",
    voiceListening: "सुन रहा हूँ... रोकने के लिए टैप करें",

    // ---- Login page ----
    welcomeBack: "वापसी पर स्वागत है",
    loginSubtitle: "FarmOrbit जारी रखने के लिए लॉगिन करें",
    emailAddress: "ईमेल पता",
    enterEmail: "अपना ईमेल दर्ज करें",
    password: "पासवर्ड",
    enterPassword: "अपना पासवर्ड दर्ज करें",
    showPassword: "दिखाएं",
    hidePassword: "छिपाएं",
    rememberMe: "मुझे याद रखें",
    forgotPassword: "पासवर्ड भूल गए?",
    loginButton: "लॉगिन",
    or: "या",
    dontHaveAccount: "खाता नहीं है?",
    createAccount: "खाता बनाएं",
    fillAllFields: "कृपया सभी फ़ील्ड भरें",
    loginSuccessful: "लॉगिन सफल!",
  },

  // ==================== PUNJABI ====================
  pa: {
    home: "ਹੋਮ",
    fullName: "ਪੂਰਾ ਨਾਮ",
    selectState: "ਰਾਜ ਚੁਣੋ",
selectDistrict: "ਜ਼ਿਲ੍ਹਾ ਚੁਣੋ",
selectALocation: "ਇੱਕ ਸਥਾਨ ਚੁਣੋ",
weatherStatus: "ਮੌਸਮ ਦੀ ਸਥਿਤੀ",
farmingAdvice: "ਖੇਤੀ ਸਲਾਹ",
humidityLabel: "ਨਮੀ",
windLabel: "ਹਵਾ",
rainChanceLabel: "ਬਾਰਿਸ਼ ਦੀ ਸੰਭਾਵਨਾ",
forecast: "ਪੂਰਵ ਅਨੁਮਾਨ",
cropInformation: "ਫਸਲ ਜਾਣਕਾਰੀ",
cropIntro: "ਕਿਸਾਨਾਂ ਨੂੰ ਆਪਣੀ ਖੇਤੀ ਦੀ ਯੋਜਨਾ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਲਈ ਵੱਖ-ਵੱਖ ਫਸਲਾਂ ਦੀ ਲਾਭਦਾਇਕ ਜਾਣਕਾਰੀ ਦੇਖੋ।",
seasonLabel: "ਮੌਸਮ",
soilLabel: "ਮਿੱਟੀ",
waterRequirementLabel: "ਪਾਣੀ ਦੀ ਲੋੜ",
growingDurationLabel: "ਉਗਾਉਣ ਦੀ ਮਿਆਦ",
farmingTipLabel: "💡 ਖੇਤੀ ਸਲਾਹ",

wheat: "ਕਣਕ",
rice: "ਚੌਲ",
maize: "ਮੱਕੀ",
cotton: "ਕਪਾਹ",
mustard: "ਸਰ੍ਹੋਂ",
onion: "ਪਿਆਜ਼",
potato: "ਆਲੂ",
tomato: "ਟਮਾਟਰ",

rabi: "ਹਾੜੀ",
kharif: "ਸਾਉਣੀ",
rabiKharif: "ਹਾੜੀ/ਸਾਉਣੀ",
kharifRabi: "ਸਾਉਣੀ/ਹਾੜੀ",

loamySoil: "ਦੋਮਟ ਮਿੱਟੀ",
clayeySoil: "ਚੀਕਣੀ ਮਿੱਟੀ",
wellDrainedSoil: "ਚੰਗੀ ਨਿਕਾਸੀ ਵਾਲੀ ਮਿੱਟੀ",
blackSoil: "ਕਾਲੀ ਮਿੱਟੀ",
sandyLoam: "ਰੇਤਲੀ ਦੋਮਟ ਮਿੱਟੀ",

waterLow: "ਘੱਟ",
waterModerate: "ਦਰਮਿਆਨਾ",
waterHigh: "ਵੱਧ",

duration90_120: "90-120 ਦਿਨ",
duration100_150: "100-150 ਦਿਨ",
duration110_140: "110-140 ਦਿਨ",
duration120_150: "120-150 ਦਿਨ",
duration160_180: "160-180 ਦਿਨ",

wheatTip: "ਮਿੱਟੀ ਦੀ ਸਹੀ ਨਮੀ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਜ਼ਿਆਦਾ ਪਾਣੀ ਦੇਣ ਤੋਂ ਬਚੋ।",
riceTip: "ਖੇਤ ਨੂੰ ਕਾਫ਼ੀ ਨਮ ਰੱਖੋ, ਖਾਸ ਕਰਕੇ ਸ਼ੁਰੂਆਤੀ ਵਿਕਾਸ ਦੇ ਦੌਰਾਨ।",
maizeTip: "ਚੰਗੀ ਨਿਕਾਸੀ ਯਕੀਨੀ ਬਣਾਓ ਅਤੇ ਸੁੱਕੇ ਦਿਨਾਂ ਵਿੱਚ ਨਿਯਮਤ ਪਾਣੀ ਦਿਓ।",
cottonTip: "ਲੋੜੀਂਦੀ ਧੁੱਪ ਦਿਓ ਅਤੇ ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਤੋਂ ਬਚੋ।",
mustardTip: "ਜ਼ਿਆਦਾ ਸਿੰਚਾਈ ਤੋਂ ਬਚੋ ਕਿਉਂਕਿ ਸਰ੍ਹੋਂ ਦਰਮਿਆਨੀ ਨਮੀ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਉੱਗਦੀ ਹੈ।",
onionTip: "ਕੰਦਾਂ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਨਿਯਮਤ ਪਾਣੀ ਦਿਓ ਅਤੇ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਤੋਂ ਬਚੋ।",
potatoTip: "ਚੰਗੀ ਨਿਕਾਸੀ ਵਾਲੀ ਮਿੱਟੀ ਵਰਤੋ ਅਤੇ ਵਿਕਾਸ ਦੌਰਾਨ ਮਿੱਟੀ ਦੀ ਨਮੀ ਇਕਸਾਰ ਰੱਖੋ।",
tomatoTip: "ਚੰਗੀ ਧੁੱਪ ਦਿਓ ਅਤੇ ਪੌਦਿਆਂ ਨੂੰ ਵਧਣ ਵੇਲੇ ਸਹਾਰਾ ਦਿਓ।",
sunny: "ਧੁੱਪ",
cloudy: "ਬੱਦਲ",
partlyCloudy: "ਅੰਸ਼ਕ ਬੱਦਲ",

yesterday: "ਬੀਤਿਆ ਕੱਲ੍ਹ",
today: "ਅੱਜ",
tomorrow: "ਆਉਣ ਵਾਲਾ ਕੱਲ੍ਹ",

extremeWeather: "🔴 ਅਤਿਅੰਤ ਮੌਸਮ",
moderateConditions: "🟡 ਦਰਮਿਆਨੀ ਸਥਿਤੀ",
normalWeather: "🟢 ਆਮ ਮੌਸਮ",

adviceHighRain: "🌧️ ਬਾਰਿਸ਼ ਦੀ ਜ਼ਿਆਦਾ ਸੰਭਾਵਨਾ। ਬੇਲੋੜੀ ਸਿੰਚਾਈ ਤੋਂ ਬਚੋ।",
adviceHighTemp: "🌱 ਵੱਧ ਤਾਪਮਾਨ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਫਸਲਾਂ ਨੂੰ ਲੋੜੀਂਦਾ ਪਾਣੀ ਮਿਲੇ।",
adviceLowRain: "💧 ਬਾਰਿਸ਼ ਦੀ ਘੱਟ ਸੰਭਾਵਨਾ। ਫਸਲਾਂ ਨੂੰ ਸਿੰਚਾਈ ਦੇਣ ਬਾਰੇ ਸੋਚੋ।",
adviceModerate: "🌾 ਮੌਸਮ ਦੀ ਸਥਿਤੀ ਦਰਮਿਆਨੀ ਹੈ। ਨਿਯਮਤ ਫਸਲ ਦੇਖਭਾਲ ਜਾਰੀ ਰੱਖੋ।",
enterFullName: "ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਦਰਜ ਕਰੋ",
phoneNumber: "ਫ਼ੋਨ ਨੰਬਰ",
enterPhoneNumber: "ਆਪਣਾ ਫ਼ੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ",
iAmA: "ਮੈਂ ਹਾਂ",
farmerRole: "ਕਿਸਾਨ",
buyerRole: "ਖਰੀਦਦਾਰ",
expertRole: "ਖੇਤੀਬਾੜੀ ਮਾਹਰ",
createPassword: "ਪਾਸਵਰਡ ਬਣਾਓ",
confirmPasswordLabel: "ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
confirmYourPassword: "ਆਪਣੇ ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
createAccountBtn: "ਖਾਤਾ ਬਣਾਓ",
joinFarmOrbitToday: "ਅੱਜ ਹੀ FarmOrbit ਨਾਲ ਜੁੜੋ",
alreadyHaveAccount: "ਪਹਿਲਾਂ ਹੀ ਖਾਤਾ ਹੈ?",
passwordsDontMatch: "ਪਾਸਵਰਡ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ!",
invalidEmail: "ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵੈਧ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।",
registrationSuccessful: "ਪੰਜੀਕਰਨ ਸਫਲ!",
    farmer: "ਕਿਸਾਨ",
    weather: "ਮੌਸਮ",
    marketplace: "ਬਾਜ਼ਾਰ",
    profile: "ਪ੍ਰੋਫਾਈਲ",
    login: "ਲੌਗਇਨ",
    register: "ਰਜਿਸਟਰ",

    welcome: "FarmOrbit ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ",

    homeDescription:
      "FarmOrbit ਇੱਕ ਸਧਾਰਨ ਪਲੇਟਫਾਰਮ ਹੈ ਜੋ ਕਿਸਾਨਾਂ ਨੂੰ ਆਪਣੀਆਂ ਖੇਤੀਬਾੜੀ ਗਤੀਵਿਧੀਆਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰਨ ਅਤੇ ਸਹੀ ਲੋਕਾਂ ਨਾਲ ਜੁੜਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",

    getStarted: "ਸ਼ੁਰੂ ਕਰੋ",

    whatWeOffer: "FarmOrbit ਕੀ ਪੇਸ਼ ਕਰਦਾ ਹੈ",

    featuresSubtitle:
      "FarmOrbit ਪਲੇਟਫਾਰਮ ਦੀਆਂ ਕੁਝ ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ।",

    cropManagement: "ਫਸਲ ਪ੍ਰਬੰਧਨ",

    cropManagementText:
      "ਕਿਸਾਨ ਆਪਣੀਆਂ ਫਸਲਾਂ, ਬਿਜਾਈ ਦੀਆਂ ਤਰੀਕਾਂ ਅਤੇ ਸੰਭਾਵਿਤ ਕਟਾਈ ਦੇ ਸਮੇਂ ਨੂੰ ਟਰੈਕ ਕਰ ਸਕਦੇ ਹਨ।",

    marketplaceText:
      "ਖਰੀਦਦਾਰਾਂ ਨਾਲ ਸਿੱਧਾ ਜੁੜੋ ਅਤੇ ਆਪਣੀ ਪੈਦਾਵਾਰ ਵਾਜਬ ਕੀਮਤ 'ਤੇ ਵੇਚੋ।",

    weatherUpdates: "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ",

    weatherText:
      "ਖੇਤੀਬਾੜੀ ਦੀਆਂ ਗਤੀਵਿਧੀਆਂ ਦੀ ਬਿਹਤਰ ਯੋਜਨਾ ਬਣਾਉਣ ਲਈ ਸੌਖੀ ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰੋ।",

    farmerCommunity: "ਕਿਸਾਨ ਭਾਈਚਾਰਾ",

    farmerCommunityText:
      "ਕਿਸਾਨਾਂ ਲਈ ਸਵਾਲ ਪੁੱਛਣ ਅਤੇ ਆਪਣੇ ਤਜਰਬੇ ਸਾਂਝੇ ਕਰਨ ਦੀ ਜਗ੍ਹਾ।",

    cropRecommendation: "ਫਸਲ ਦੀ ਸਿਫਾਰਸ਼",

    whyFarmOrbit: "FarmOrbit ਕਿਉਂ?",

    aboutFarmOrbit:
      "ਕਈ ਕਿਸਾਨਾਂ ਨੂੰ ਸਹੀ ਫਸਲ ਦੀ ਜਾਣਕਾਰੀ ਦੀ ਘਾਟ, ਵਾਜਬ ਕੀਮਤ ਵਾਲੇ ਖਰੀਦਦਾਰ ਲੱਭਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਅਤੇ ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਤੱਕ ਸੀਮਿਤ ਪਹੁੰਚ ਵਰਗੀਆਂ ਸਮੱਸਿਆਵਾਂ ਦਾ ਸਾਹਮਣਾ ਕਰਨਾ ਪੈਂਦਾ ਹੈ। FarmOrbit ਇਹ ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਇੱਕ ਆਸਾਨ ਪਲੇਟਫਾਰਮ 'ਤੇ ਲਿਆ ਕੇ ਇਨ੍ਹਾਂ ਸਮੱਸਿਆਵਾਂ ਨੂੰ ਹੱਲ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ।",

    readyToExplore:
      "ਕੀ ਤੁਸੀਂ FarmOrbit ਨੂੰ ਐਕਸਪਲੋਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋ?",

    joinCommunity:
      "ਸਾਡੇ ਨਾਲ ਜੁੜੋ ਅਤੇ ਇੱਕ ਬਿਹਤਰ ਖੇਤੀਬਾੜੀ ਭਾਈਚਾਰੇ ਦਾ ਹਿੱਸਾ ਬਣੋ।",

    joinNow: "ਹੁਣੇ ਜੁੜੋ",

    selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
    voiceStart: "ਬੋਲੋ",
    voiceListening: "ਸੁਣ ਰਿਹਾ ਹਾਂ... ਰੋਕਣ ਲਈ ਟੈਪ ਕਰੋ",

    // ---- Login page ----
    welcomeBack: "ਮੁੜ ਸੁਆਗਤ ਹੈ",
    loginSubtitle: "FarmOrbit ਜਾਰੀ ਰੱਖਣ ਲਈ ਲੌਗਇਨ ਕਰੋ",
    emailAddress: "ਈਮੇਲ ਪਤਾ",
    enterEmail: "ਆਪਣਾ ਈਮੇਲ ਦਰਜ ਕਰੋ",
    password: "ਪਾਸਵਰਡ",
    enterPassword: "ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ",
    showPassword: "ਵਿਖਾਓ",
    hidePassword: "ਲੁਕਾਓ",
    rememberMe: "ਮੈਨੂੰ ਯਾਦ ਰੱਖੋ",
    forgotPassword: "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",
    loginButton: "ਲੌਗਇਨ",
    or: "ਜਾਂ",
    dontHaveAccount: "ਖਾਤਾ ਨਹੀਂ ਹੈ?",
    createAccount: "ਖਾਤਾ ਬਣਾਓ",
    fillAllFields: "ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਖੇਤਰ ਭਰੋ",
    loginSuccessful: "ਲੌਗਇਨ ਸਫਲ!",
  },
};


// Offline UI phrase translations used across every route (including lazy-loaded pages).
const UI_TRANSLATIONS = {
  "hi": {
    "Loading page...": "पेज लोड हो रहा है...",
    "Manage your farm activities and keep track of your crops.": "अपनी खेती की गतिविधियों को व्यवस्थित करें और फसलों पर नज़र रखें।",
    "Add New Crop": "नई फसल जोड़ें",
    "Farmer Account": "किसान खाता",
    "View Profile →": "प्रोफ़ाइल देखें →",
    "Total Crops": "कुल फसलें",
    "Growing Crops": "उगती हुई फसलें",
    "Harvested Crops": "कटी हुई फसलें",
    "Farm Activity": "खेत की गतिविधियाँ",
    "Recent Crops": "हाल की फसलें",
    "Your latest crop activities": "आपकी हाल की फसल गतिविधियाँ",
    "View All →": "सभी देखें →",
    "No crops added yet": "अभी तक कोई फसल नहीं जोड़ी गई है",
    "Start managing your farm by adding your first crop.": "अपनी पहली फसल जोड़कर अपने खेत का प्रबंधन शुरू करें।",
    "Add Your First Crop": "अपनी पहली फसल जोड़ें",
    "Quick Actions": "त्वरित कार्य",
    "Access your frequently used features": "अक्सर उपयोग की जाने वाली सुविधाओं तक पहुँचें",
    "Add Crop": "फसल जोड़ें",
    "Add a new crop to your farm": "अपने खेत में नई फसल जोड़ें",
    "My Crops": "मेरी फसलें",
    "View and manage your crops": "अपनी फसलों को देखें और प्रबंधित करें",
    "My Farms": "मेरे खेत",
    "View and manage your farms": "अपने खेतों को देखें और प्रबंधित करें",
    "My Profile": "मेरी प्रोफ़ाइल",
    "Manage your farmer profile": "अपनी किसान प्रोफ़ाइल प्रबंधित करें",
    "My Dashboard": "मेरा डैशबोर्ड",
    "Profile": "प्रोफ़ाइल",
    "Logout": "लॉगआउट",
    "Empowering agriculture through accessible technology, useful information and smarter farming solutions.": "सुलभ तकनीक, उपयोगी जानकारी और बेहतर कृषि समाधानों के माध्यम से खेती को सशक्त बनाना।",
    "Explore": "एक्सप्लोर करें",
    "Our Features": "हमारी सुविधाएँ",
    "About Us": "हमारे बारे में",
    "Get Started": "शुरू करें",
    "Login": "लॉगिन",
    "Create Account": "खाता बनाएं",
    "Farmer Dashboard": "किसान डैशबोर्ड",
    "Crop Recommendations": "फसल सुझाव",
    "English": "अंग्रेज़ी",
    "Log in": "लॉग इन",
    "Farmer Profile": "किसान प्रोफ़ाइल",
    "Manage your personal information": "अपनी व्यक्तिगत जानकारी प्रबंधित करें",
    "Full Name": "पूरा नाम",
    "Email": "ईमेल",
    "Email Address": "ईमेल पता",
    "Phone": "फ़ोन",
    "Phone Number": "फ़ोन नंबर",
    "Village": "गाँव",
    "District": "ज़िला",
    "State": "राज्य",
    "Save Profile": "प्रोफ़ाइल सेव करें",
    "Cancel": "रद्द करें",
    "Edit Profile": "प्रोफ़ाइल संपादित करें",
    "Checking authentication...": "प्रमाणीकरण जाँचा जा रहा है...",
    "Crop Management": "फसल प्रबंधन",
    "Record your new crop details to track growth, location, and harvest status.": "विकास, स्थान और कटाई की स्थिति पर नज़र रखने के लिए अपनी नई फसल का विवरण दर्ज करें।",
    "Crop Name": "फसल का नाम",
    "Crop Type": "फसल का प्रकार",
    "Field Location": "खेत का स्थान",
    "Planting Date": "बुवाई की तारीख",
    "Crop Status": "फसल की स्थिति",
    "Growing": "बढ़ रही है",
    "Harvested": "कटाई हो गई",
    "This section is under development and will be added soon.": "यह अनुभाग अभी विकसित किया जा रहा है और जल्द ही जोड़ा जाएगा।",
    "SMART AGRICULTURE PLATFORM": "स्मार्ट कृषि प्लेटफ़ॉर्म",
    "Growing a Better": "बेहतर भविष्य की ओर",
    "Future Together.": "साथ मिलकर।",
    "Empowering farmers with smarter tools, useful insights and technology to make every farming decision count.": "बेहतर उपकरणों, उपयोगी जानकारियों और तकनीक के साथ किसानों को सशक्त बनाना, ताकि खेती का हर निर्णय बेहतर हो।",
    "Explore FarmOrbit →": "FarmOrbit देखें →",
    "Discover More": "और जानें",
    "Built for farmers. Designed for growth.": "किसानों के लिए बना। प्रगति के लिए डिज़ाइन किया गया।",
    "WELCOME TO FARMORBIT": "FARMORBIT में आपका स्वागत है",
    "Bringing Technology": "तकनीक को लाना",
    "Closer to Agriculture.": "खेती के और करीब।",
    "Agriculture is the foundation of our future. FarmOrbit brings farming information and useful digital tools together in one accessible platform. Our goal is to make agricultural technology simpler and more accessible for everyone.": "कृषि हमारे भविष्य की नींव है। FarmOrbit खेती की जानकारी और उपयोगी डिजिटल उपकरणों को एक आसान प्लेटफ़ॉर्म पर लाता है। हमारा लक्ष्य कृषि तकनीक को सभी के लिए सरल और सुलभ बनाना है।",
    "Smarter Farming Starts Here": "बेहतर खेती की शुरुआत यहाँ से",
    "One platform to explore your farm, understand conditions and discover better agricultural practices.": "अपने खेत को समझने, परिस्थितियों की जानकारी पाने और बेहतर कृषि तरीकों को जानने के लिए एक ही प्लेटफ़ॉर्म।",
    "WHAT WE OFFER": "हम क्या प्रदान करते हैं",
    "Everything You Need": "आपकी ज़रूरत की हर चीज़",
    "To Grow Better.": "बेहतर विकास के लिए।",
    "Explore tools designed to support everyday farming needs.": "रोज़मर्रा की खेती की ज़रूरतों के लिए बनाए गए उपकरण देखें।",
    "Explore feature": "सुविधा देखें",
    "Agriculture meets innovation": "कृषि और नवाचार का संगम",
    "OUR PURPOSE": "हमारा उद्देश्य",
    "Making Agriculture": "कृषि को बनाना",
    "More Connected.": "और अधिक जुड़ा हुआ।",
    "FarmOrbit is designed to bridge the gap between traditional farming practices and modern technology. We aim to provide farmers with accessible information and digital tools that support informed decisions.": "FarmOrbit पारंपरिक खेती और आधुनिक तकनीक के बीच की दूरी कम करने के लिए बनाया गया है। हमारा उद्देश्य किसानों को ऐसी जानकारी और डिजिटल उपकरण देना है जो बेहतर निर्णय लेने में मदद करें।",
    "Easy-to-use digital tools": "आसान डिजिटल उपकरण",
    "Useful agricultural information": "उपयोगी कृषि जानकारी",
    "Farmer-focused experience": "किसान-केंद्रित अनुभव",
    "Join FarmOrbit →": "FarmOrbit से जुड़ें →",
    "YOUR FARMING JOURNEY STARTS HERE": "आपकी खेती की यात्रा यहाँ से शुरू होती है",
    "Let's Grow Something": "आइए कुछ बेहतर उगाएँ",
    "Great Together.": "मिलकर।",
    "Take the next step towards a more informed and connected farming experience.": "अधिक जानकारीपूर्ण और जुड़ी हुई खेती के अनुभव की ओर अगला कदम बढ़ाएँ।",
    "Get Started Today →": "आज ही शुरू करें →",
    "Join FarmOrbit and grow smarter.": "FarmOrbit से जुड़ें और बेहतर तरीके से खेती करें।",
    "Account Type": "खाते का प्रकार",
    "Farmer": "किसान",
    "Buyer": "खरीदार",
    "Agriculture Expert": "कृषि विशेषज्ञ",
    "Already have an account?": "पहले से खाता है?",
    "No crops added yet.": "अभी तक कोई फसल नहीं जोड़ी गई है।",
    "Loading crops...": "फसलें लोड हो रही हैं...",
    "Retry": "फिर कोशिश करें",
    "Search your crops": "अपनी फसलें खोजें",
    "Filter by type": "प्रकार के अनुसार फ़िल्टर करें",
    "All Types": "सभी प्रकार",
    "Edit Crop": "फसल संपादित करें",
    "No crops found. Try another name or type.": "कोई फसल नहीं मिली। कोई दूसरा नाम या प्रकार आज़माएँ।",
    "Type:": "प्रकार:",
    "Location:": "स्थान:",
    "Planted:": "बुवाई:",
    "Edit": "संपादित करें",
    "Delete": "हटाएँ",
    "View and manage all your farms.": "अपने सभी खेतों को देखें और प्रबंधित करें।",
    "Add Farm": "खेत जोड़ें",
    "Add a New Farm": "नया खेत जोड़ें",
    "Enter your farm details and location.": "अपने खेत का विवरण और स्थान दर्ज करें।",
    "Farm Name": "खेत का नाम",
    "Region": "क्षेत्र",
    "Choose region": "क्षेत्र चुनें",
    "State / UT": "राज्य / केंद्र शासित प्रदेश",
    "Choose state": "राज्य चुनें",
    "Area / District / Tehsil / Village": "क्षेत्र / ज़िला / तहसील / गाँव",
    "Farm Area": "खेत का क्षेत्रफल",
    "Acres": "एकड़",
    "Hectares": "हेक्टेयर",
    "What do you grow on this farm?": "इस खेत में आप क्या उगाते हैं?",
    "Save Farm": "खेत सेव करें",
    "My Farm Atlas": "मेरे खेतों का नक्शा",
    "Choose a region, state and area to view the farms saved there.": "यहाँ सेव किए गए खेत देखने के लिए क्षेत्र, राज्य और स्थान चुनें।",
    "1. Select Region": "1. क्षेत्र चुनें",
    "All regions": "सभी क्षेत्र",
    "2. Select State": "2. राज्य चुनें",
    "All states": "सभी राज्य",
    "3. Select Area / District": "3. क्षेत्र / ज़िला चुनें",
    "All areas": "सभी क्षेत्र",
    "4. Select Farm": "4. खेत चुनें",
    "All matching farms": "सभी मेल खाते खेत",
    "No farms match this location yet. Add a farm with the selected region, state and area.": "इस स्थान के लिए अभी कोई खेत नहीं मिला। चुने गए क्षेत्र, राज्य और स्थान के साथ खेत जोड़ें।",
    "Farm Locations": "खेतों के स्थान",
    "Demo pins are placed in approximate rural/agricultural areas, not on verified farm plots. Save exact GPS coordinates for each real farm when available.": "डेमो पिन अनुमानित ग्रामीण/कृषि क्षेत्रों में दिखाए गए हैं, सत्यापित खेतों पर नहीं। उपलब्ध होने पर हर वास्तविक खेत के सटीक GPS निर्देशांक सेव करें।",
    "OpenStreetMap": "OpenStreetMap",
    "Clear filters": "फ़िल्टर हटाएँ",
    "Click the Add Farm button to add your first farm.": "अपना पहला खेत जोड़ने के लिए 'खेत जोड़ें' बटन पर क्लिक करें।",
    "No farms found for this selection": "इस चयन के लिए कोई खेत नहीं मिला",
    "Try another area or clear the filters.": "कोई दूसरा स्थान चुनें या फ़िल्टर हटाएँ।",
    "Region:": "क्षेत्र:",
    "State:": "राज्य:",
    "Area / District:": "क्षेत्र / ज़िला:",
    "Grows:": "उगाई जाने वाली फसल:",
    "404 - Page not found": "404 - पेज नहीं मिला",
    "The page you are looking for does not exist.": "आप जिस पेज को खोज रहे हैं, वह मौजूद नहीं है।",
    "Go to Home": "होम पर जाएँ",
    "🌱 FARMORBIT AGRICULTURE": "🌱 FARMORBIT कृषि",
    "Crop Recommendation": "फसल सुझाव",
    "Find suitable crops based on your farming conditions.": "अपनी खेती की परिस्थितियों के आधार पर उपयुक्त फसलें खोजें।",
    "🌿 Tell Us About Your Farm": "🌿 अपने खेत के बारे में बताएँ",
    "Answer these questions to find matching crops.": "मेल खाने वाली फसलें खोजने के लिए इन सवालों के जवाब दें।",
    "1. Farming Season": "1. खेती का मौसम",
    "Select season": "मौसम चुनें",
    "Kharif": "खरीफ",
    "Rabi": "रबी",
    "2. Soil Type": "2. मिट्टी का प्रकार",
    "Select soil": "मिट्टी चुनें",
    "Loamy": "दोमट",
    "Clayey": "चिकनी",
    "Sandy": "रेतीली",
    "Black": "काली",
    "3. Water Availability": "3. पानी की उपलब्धता",
    "Select availability": "उपलब्धता चुनें",
    "Low": "कम",
    "Medium": "मध्यम",
    "High": "अधिक",
    "4. Temperature": "4. तापमान",
    "Select temperature": "तापमान चुनें",
    "Below 15°C": "15°C से कम",
    "Above 25°C": "25°C से अधिक",
    "5. Land Size": "5. ज़मीन का आकार",
    "Select land size": "ज़मीन का आकार चुनें",
    "Less than 1 acre": "1 एकड़ से कम",
    "1–5 acres": "1–5 एकड़",
    "More than 5 acres": "5 एकड़ से अधिक",
    "6. Farming Goal": "6. खेती का उद्देश्य",
    "Select goal": "उद्देश्य चुनें",
    "Food grains": "खाद्यान्न",
    "Oilseeds": "तिलहन",
    "Cash crops": "नकदी फसलें",
    "Vegetables": "सब्ज़ियाँ",
    "7. Crop Duration": "7. फसल की अवधि",
    "Select duration": "अवधि चुनें",
    "Short": "कम",
    "Long": "लंबी",
    "🌱 Find Suitable Crops": "🌱 उपयुक्त फसलें खोजें",
    "Reset": "रीसेट",
    "🌾 Recommended Crops": "🌾 सुझाई गई फसलें",
    "No exact matches found. Try changing one or more answers.": "कोई सटीक मेल नहीं मिला। एक या अधिक जवाब बदलकर देखें।",
    "Recommendations are based on sample data. Verify local soil, climate and agricultural guidance before planting.": "सुझाव नमूना डेटा पर आधारित हैं। बुवाई से पहले स्थानीय मिट्टी, जलवायु और कृषि सलाह की पुष्टि करें।",
    "🌿 Explore Major Crops": "🌿 प्रमुख फसलों के बारे में जानें",
    "🌾 Mandi Market Prices": "🌾 मंडी के बाज़ार भाव",
    "Check available crop prices and compare mandi rates.": "उपलब्ध फसल कीमतें देखें और मंडी के भाव की तुलना करें।",
    "Search Crop": "फसल खोजें",
    "Search District / Mandi": "ज़िला / मंडी खोजें",
    "Clear": "साफ़ करें",
    "Loading mandi prices...": "मंडी के भाव लोड हो रहे हैं...",
    "Try Again": "फिर कोशिश करें",
    "Latest Market Price": "नवीनतम बाज़ार भाव",
    "No prices found": "कोई भाव नहीं मिला",
    "Try another crop name or district/mandi name.": "फसल या ज़िले/मंडी का कोई दूसरा नाम आज़माएँ।",
    "Minimum Price": "न्यूनतम कीमत",
    "Maximum Price": "अधिकतम कीमत",
    "Modal Price": "मॉडल कीमत",
    "Find crop prices in your area": "अपने क्षेत्र में फसल के भाव खोजें",
    "Enter a crop name, a district, or both, then click Search Prices.": "फसल का नाम, ज़िला या दोनों दर्ज करें, फिर भाव खोजें पर क्लिक करें।",
    "Smart Tracker – Nearby Mandi Prices": "स्मार्ट ट्रैकर – नज़दीकी मंडी भाव",
    "Compare crop prices and find mandis offering better rates.": "फसल के भाव की तुलना करें और बेहतर कीमत देने वाली मंडियाँ खोजें।",
    "Use My Location": "मेरी लोकेशन का उपयोग करें",
    "Search by City": "शहर से खोजें",
    "Select Crop": "फसल चुनें",
    "City / District": "शहर / ज़िला",
    "Nearby Radius": "आस-पास की दूरी",
    "10 km": "10 किमी",
    "25 km": "25 किमी",
    "50 km": "50 किमी",
    "100 km": "100 किमी",
    "200 km": "200 किमी",
    "Compare Prices": "भाव की तुलना करें",
    "No nearby mandi records found. Try a larger radius, another crop, or City Search. Mandi coordinates may also be missing from the API.": "पास की मंडियों का रिकॉर्ड नहीं मिला। अधिक दूरी, दूसरी फसल या शहर से खोजने का प्रयास करें। API में मंडी के निर्देशांक भी उपलब्ध नहीं हो सकते हैं।",
    "Lowest Modal Price": "सबसे कम मॉडल कीमत",
    "Highest Modal Price": "सबसे अधिक मॉडल कीमत",
    "Price Difference": "कीमत का अंतर",
    "Between listed mandis": "सूचीबद्ध मंडियों के बीच",
    "Mandi": "मंडी",
    "Distance": "दूरी",
    "Weather & Farm Conditions": "मौसम और खेत की स्थिति",
    "Understand the weather. Make more informed farming decisions.": "मौसम को समझें और खेती के बेहतर निर्णय लें।",
    "Search an Indian city": "भारत का शहर खोजें",
    "Fetching weather data...": "मौसम की जानकारी प्राप्त की जा रही है...",
    "Choose a city to get started": "शुरू करने के लिए शहर चुनें",
    "Search for an Indian city to view its weather and farming insights.": "मौसम और खेती संबंधी जानकारी देखने के लिए भारत का शहर खोजें।",
    "Weather Alerts": "मौसम अलर्ट",
    "Conditions that may need your attention": "ऐसी परिस्थितियाँ जिन पर ध्यान देना ज़रूरी हो सकता है",
    "These are informational alerts generated by this app, not official government weather warnings.": "ये इस ऐप द्वारा तैयार की गई जानकारीपरक चेतावनियाँ हैं, आधिकारिक सरकारी मौसम चेतावनियाँ नहीं।",
    "Smart Farming Recommendations": "स्मार्ट खेती के सुझाव",
    "Recommendations are general guidance. Crop type, growth stage, soil moisture and local agricultural advice should also be considered.": "ये सुझाव सामान्य मार्गदर्शन हैं। फसल का प्रकार, विकास चरण, मिट्टी की नमी और स्थानीय कृषि सलाह को भी ध्यान में रखें।",
    "Sunny": "धूप",
    "Partly Cloudy": "आंशिक बादल",
    "Cloudy": "बादल",
    "Foggy": "कोहरा",
    "Rainy": "बारिश",
    "Snowy": "बर्फ़बारी",
    "Thunderstorm": "आंधी-तूफ़ान",
    "Unavailable": "उपलब्ध नहीं",
    "Please fill all required fields.": "कृपया सभी आवश्यक फ़ील्ड भरें।",
    "Password must contain at least 8 characters.": "पासवर्ड में कम से कम 8 अक्षर होने चाहिए।",
    "Passwords do not match.": "पासवर्ड मेल नहीं खाते।",
    "Registration successful!": "पंजीकरण सफल!",
    "Please fill all the fields.": "कृपया सभी फ़ील्ड भरें।",
    "Failed to add crop.": "फसल जोड़ने में विफल।",
    "Cannot connect to the backend. Make sure the server is running.": "बैकएंड से कनेक्ट नहीं हो पा रहा। सुनिश्चित करें कि सर्वर चल रहा है।",
    "Cannot connect to the backend. Make sure it is running.": "बैकएंड से कनेक्ट नहीं हो पा रहा। सुनिश्चित करें कि यह चल रहा है।",
    "Crop added successfully!": "फसल सफलतापूर्वक जोड़ दी गई!",
    "Failed to fetch crops.": "फसलें प्राप्त नहीं हो सकीं।",
    "Home": "होम",
    "Weather": "मौसम",
    "Register": "पंजीकरण",
    "Select language": "भाषा चुनें",
    "Main navigation": "मुख्य नेविगेशन",
    "Toggle navigation menu": "नेविगेशन मेनू खोलें या बंद करें",
    "Smart Crop Management": "स्मार्ट फसल प्रबंधन",
    "Organise your farming activities and explore crop recommendations based on your farming conditions.": "अपनी खेती की गतिविधियों को व्यवस्थित करें और खेती की परिस्थितियों के आधार पर फसल सुझाव देखें।",
    "Weather Insights": "मौसम की जानकारी",
    "Access weather information and understand how changing conditions may affect your farming activities.": "मौसम की जानकारी प्राप्त करें और समझें कि बदलती परिस्थितियाँ खेती को कैसे प्रभावित कर सकती हैं।",
    "Agricultural Insights": "कृषि संबंधी जानकारी",
    "Explore useful agricultural information and make more informed farming decisions.": "उपयोगी कृषि जानकारी देखें और बेहतर जानकारी के साथ खेती के निर्णय लें।",
    "Healthy crop growing in a field": "खेत में उगती स्वस्थ फसल",
    "Weather monitoring over agricultural farmland": "कृषि भूमि पर मौसम की निगरानी",
    "Farmers sharing agricultural knowledge": "कृषि संबंधी जानकारी साझा करते किसान",
    "हिन्दी": "हिंदी",
    "ਪੰਜਾਬੀ": "पंजाबी",
    "Select Language": "भाषा चुनें",
    "Your Profile": "आपकी प्रोफ़ाइल",
    "Save": "सेव करें",
    "Update": "अपडेट करें",
    "Submit": "जमा करें",
    "Enter crop name": "फसल का नाम दर्ज करें",
    "Enter crop type": "फसल का प्रकार दर्ज करें",
    "Enter field location": "खेत का स्थान दर्ज करें",
    "Enter your full name": "अपना पूरा नाम दर्ज करें",
    "Enter your email": "अपना ईमेल दर्ज करें",
    "Enter your phone number": "अपना फ़ोन नंबर दर्ज करें",
    "Enter your password": "अपना पासवर्ड दर्ज करें",
    "Confirm Password": "पासवर्ड की पुष्टि करें",
    "Password": "पासवर्ड",
    "Remember me": "मुझे याद रखें",
    "Forgot Password?": "पासवर्ड भूल गए?",
    "Show": "दिखाएँ",
    "Hide": "छिपाएँ",
    "Login to continue to FarmOrbit": "FarmOrbit जारी रखने के लिए लॉगिन करें",
    "Welcome Back": "वापसी पर स्वागत है",
    "Welcome to FarmOrbit": "FarmOrbit में आपका स्वागत है",
    "Please enter a valid email address.": "कृपया मान्य ईमेल पता दर्ज करें।",
    "Login successful!": "लॉगिन सफल!",
    "All": "सभी",
    "Unknown Crop": "अज्ञात फसल",
    "North India": "उत्तर भारत",
    "South India": "दक्षिण भारत",
    "East India": "पूर्वी भारत",
    "West India": "पश्चिमी भारत",
    "Central India": "मध्य भारत",
    "North East India": "पूर्वोत्तर भारत",
    "15-25°C": "15-25°C",
    "Rain Chance": "बारिश की संभावना",
    "Humidity": "नमी",
    "Wind": "हवा",
    "Forecast": "पूर्वानुमान",
    "Today": "आज",
    "Tomorrow": "कल",
    "Yesterday": "बीता हुआ कल"
  },
  "pa": {
    "Loading page...": "ਪੰਨਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
    "Manage your farm activities and keep track of your crops.": "ਆਪਣੀਆਂ ਖੇਤੀ ਗਤੀਵਿਧੀਆਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ ਅਤੇ ਫ਼ਸਲਾਂ ਦਾ ਰਿਕਾਰਡ ਰੱਖੋ।",
    "Add New Crop": "ਨਵੀਂ ਫ਼ਸਲ ਜੋੜੋ",
    "Farmer Account": "ਕਿਸਾਨ ਖਾਤਾ",
    "View Profile →": "ਪ੍ਰੋਫ਼ਾਈਲ ਵੇਖੋ →",
    "Total Crops": "ਕੁੱਲ ਫ਼ਸਲਾਂ",
    "Growing Crops": "ਵਧ ਰਹੀਆਂ ਫ਼ਸਲਾਂ",
    "Harvested Crops": "ਕਟਾਈ ਹੋਈਆਂ ਫ਼ਸਲਾਂ",
    "Farm Activity": "ਖੇਤ ਦੀਆਂ ਗਤੀਵਿਧੀਆਂ",
    "Recent Crops": "ਹਾਲੀਆ ਫ਼ਸਲਾਂ",
    "Your latest crop activities": "ਤੁਹਾਡੀਆਂ ਹਾਲੀਆ ਫ਼ਸਲ ਗਤੀਵਿਧੀਆਂ",
    "View All →": "ਸਭ ਵੇਖੋ →",
    "No crops added yet": "ਹਾਲੇ ਕੋਈ ਫ਼ਸਲ ਨਹੀਂ ਜੋੜੀ ਗਈ",
    "Start managing your farm by adding your first crop.": "ਆਪਣੀ ਪਹਿਲੀ ਫ਼ਸਲ ਜੋੜ ਕੇ ਖੇਤ ਦਾ ਪ੍ਰਬੰਧ ਸ਼ੁਰੂ ਕਰੋ।",
    "Add Your First Crop": "ਆਪਣੀ ਪਹਿਲੀ ਫ਼ਸਲ ਜੋੜੋ",
    "Quick Actions": "ਤੁਰੰਤ ਕਾਰਵਾਈਆਂ",
    "Access your frequently used features": "ਅਕਸਰ ਵਰਤੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਸਹੂਲਤਾਂ ਤੱਕ ਪਹੁੰਚੋ",
    "Add Crop": "ਫ਼ਸਲ ਜੋੜੋ",
    "Add a new crop to your farm": "ਆਪਣੇ ਖੇਤ ਵਿੱਚ ਨਵੀਂ ਫ਼ਸਲ ਜੋੜੋ",
    "My Crops": "ਮੇਰੀਆਂ ਫ਼ਸਲਾਂ",
    "View and manage your crops": "ਆਪਣੀਆਂ ਫ਼ਸਲਾਂ ਵੇਖੋ ਅਤੇ ਪ੍ਰਬੰਧ ਕਰੋ",
    "My Farms": "ਮੇਰੇ ਖੇਤ",
    "View and manage your farms": "ਆਪਣੇ ਖੇਤ ਵੇਖੋ ਅਤੇ ਪ੍ਰਬੰਧ ਕਰੋ",
    "My Profile": "ਮੇਰੀ ਪ੍ਰੋਫ਼ਾਈਲ",
    "Manage your farmer profile": "ਆਪਣੀ ਕਿਸਾਨ ਪ੍ਰੋਫ਼ਾਈਲ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ",
    "My Dashboard": "ਮੇਰਾ ਡੈਸ਼ਬੋਰਡ",
    "Profile": "ਪ੍ਰੋਫ਼ਾਈਲ",
    "Logout": "ਲੌਗ ਆਉਟ",
    "Empowering agriculture through accessible technology, useful information and smarter farming solutions.": "ਪਹੁੰਚਯੋਗ ਤਕਨਾਲੋਜੀ, ਲਾਭਦਾਇਕ ਜਾਣਕਾਰੀ ਅਤੇ ਸਮਝਦਾਰ ਖੇਤੀ ਹੱਲਾਂ ਰਾਹੀਂ ਖੇਤੀਬਾੜੀ ਨੂੰ ਮਜ਼ਬੂਤ ਬਣਾਉਣਾ।",
    "Explore": "ਵੇਖੋ",
    "Our Features": "ਸਾਡੀਆਂ ਸਹੂਲਤਾਂ",
    "About Us": "ਸਾਡੇ ਬਾਰੇ",
    "Get Started": "ਸ਼ੁਰੂ ਕਰੋ",
    "Login": "ਲੌਗਇਨ",
    "Create Account": "ਖਾਤਾ ਬਣਾਓ",
    "Farmer Dashboard": "ਕਿਸਾਨ ਡੈਸ਼ਬੋਰਡ",
    "Crop Recommendations": "ਫ਼ਸਲ ਦੀ ਸਿਫ਼ਾਰਸ਼",
    "English": "ਅੰਗਰੇਜ਼ੀ",
    "Log in": "ਲੌਗ ਇਨ",
    "Farmer Profile": "ਕਿਸਾਨ ਪ੍ਰੋਫ਼ਾਈਲ",
    "Manage your personal information": "ਆਪਣੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ",
    "Full Name": "ਪੂਰਾ ਨਾਮ",
    "Email": "ਈਮੇਲ",
    "Email Address": "ਈਮੇਲ ਪਤਾ",
    "Phone": "ਫ਼ੋਨ",
    "Phone Number": "ਫ਼ੋਨ ਨੰਬਰ",
    "Village": "ਪਿੰਡ",
    "District": "ਜ਼ਿਲ੍ਹਾ",
    "State": "ਰਾਜ",
    "Save Profile": "ਪ੍ਰੋਫ਼ਾਈਲ ਸੰਭਾਲੋ",
    "Cancel": "ਰੱਦ ਕਰੋ",
    "Edit Profile": "ਪ੍ਰੋਫ਼ਾਈਲ ਸੋਧੋ",
    "Checking authentication...": "ਪ੍ਰਮਾਣਿਕਤਾ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
    "Crop Management": "ਫ਼ਸਲ ਪ੍ਰਬੰਧਨ",
    "Record your new crop details to track growth, location, and harvest status.": "ਵਾਧੇ, ਥਾਂ ਅਤੇ ਕਟਾਈ ਦੀ ਸਥਿਤੀ ਦਾ ਰਿਕਾਰਡ ਰੱਖਣ ਲਈ ਨਵੀਂ ਫ਼ਸਲ ਦਾ ਵੇਰਵਾ ਭਰੋ।",
    "Crop Name": "ਫ਼ਸਲ ਦਾ ਨਾਮ",
    "Crop Type": "ਫ਼ਸਲ ਦੀ ਕਿਸਮ",
    "Field Location": "ਖੇਤ ਦੀ ਥਾਂ",
    "Planting Date": "ਬਿਜਾਈ ਦੀ ਮਿਤੀ",
    "Crop Status": "ਫ਼ਸਲ ਦੀ ਸਥਿਤੀ",
    "Growing": "ਵਧ ਰਹੀ ਹੈ",
    "Harvested": "ਕਟਾਈ ਹੋ ਗਈ",
    "This section is under development and will be added soon.": "ਇਹ ਭਾਗ ਹਾਲੇ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ ਅਤੇ ਜਲਦੀ ਜੋੜਿਆ ਜਾਵੇਗਾ।",
    "SMART AGRICULTURE PLATFORM": "ਸਮਾਰਟ ਖੇਤੀਬਾੜੀ ਪਲੇਟਫਾਰਮ",
    "Growing a Better": "ਬਿਹਤਰ ਭਵਿੱਖ ਵੱਲ",
    "Future Together.": "ਇਕੱਠੇ ਮਿਲ ਕੇ।",
    "Empowering farmers with smarter tools, useful insights and technology to make every farming decision count.": "ਸਮਝਦਾਰ ਸਾਧਨਾਂ, ਲਾਭਦਾਇਕ ਜਾਣਕਾਰੀ ਅਤੇ ਤਕਨਾਲੋਜੀ ਨਾਲ ਕਿਸਾਨਾਂ ਨੂੰ ਮਜ਼ਬੂਤ ਬਣਾਉਣਾ ਤਾਂ ਜੋ ਹਰ ਖੇਤੀ ਫ਼ੈਸਲਾ ਲਾਭਦਾਇਕ ਹੋਵੇ।",
    "Explore FarmOrbit →": "FarmOrbit ਵੇਖੋ →",
    "Discover More": "ਹੋਰ ਜਾਣੋ",
    "Built for farmers. Designed for growth.": "ਕਿਸਾਨਾਂ ਲਈ ਬਣਾਇਆ। ਤਰੱਕੀ ਲਈ ਤਿਆਰ ਕੀਤਾ।",
    "WELCOME TO FARMORBIT": "FARMORBIT ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ",
    "Bringing Technology": "ਤਕਨਾਲੋਜੀ ਨੂੰ ਲਿਆਉਣਾ",
    "Closer to Agriculture.": "ਖੇਤੀਬਾੜੀ ਦੇ ਹੋਰ ਨੇੜੇ।",
    "Agriculture is the foundation of our future. FarmOrbit brings farming information and useful digital tools together in one accessible platform. Our goal is to make agricultural technology simpler and more accessible for everyone.": "ਖੇਤੀਬਾੜੀ ਸਾਡੇ ਭਵਿੱਖ ਦੀ ਨੀਂਹ ਹੈ। FarmOrbit ਖੇਤੀ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਲਾਭਦਾਇਕ ਡਿਜ਼ਿਟਲ ਸਾਧਨਾਂ ਨੂੰ ਇੱਕ ਆਸਾਨ ਪਲੇਟਫਾਰਮ ਉੱਤੇ ਲਿਆਉਂਦਾ ਹੈ। ਸਾਡਾ ਮਕਸਦ ਖੇਤੀ ਤਕਨਾਲੋਜੀ ਨੂੰ ਹਰ ਕਿਸੇ ਲਈ ਸੌਖਾ ਅਤੇ ਪਹੁੰਚਯੋਗ ਬਣਾਉਣਾ ਹੈ।",
    "Smarter Farming Starts Here": "ਸਮਝਦਾਰ ਖੇਤੀ ਇੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ",
    "One platform to explore your farm, understand conditions and discover better agricultural practices.": "ਆਪਣੇ ਖੇਤ ਨੂੰ ਜਾਣਨ, ਹਾਲਾਤ ਸਮਝਣ ਅਤੇ ਬਿਹਤਰ ਖੇਤੀ ਤਰੀਕੇ ਲੱਭਣ ਲਈ ਇੱਕ ਪਲੇਟਫਾਰਮ।",
    "WHAT WE OFFER": "ਅਸੀਂ ਕੀ ਦਿੰਦੇ ਹਾਂ",
    "Everything You Need": "ਤੁਹਾਡੀ ਲੋੜ ਦੀ ਹਰ ਚੀਜ਼",
    "To Grow Better.": "ਬਿਹਤਰ ਤਰੱਕੀ ਲਈ।",
    "Explore tools designed to support everyday farming needs.": "ਰੋਜ਼ਾਨਾ ਖੇਤੀ ਦੀਆਂ ਲੋੜਾਂ ਲਈ ਬਣਾਏ ਸਾਧਨ ਵੇਖੋ।",
    "Explore feature": "ਸਹੂਲਤ ਵੇਖੋ",
    "Agriculture meets innovation": "ਖੇਤੀਬਾੜੀ ਅਤੇ ਨਵੀਂ ਸੋਚ ਦਾ ਮੇਲ",
    "OUR PURPOSE": "ਸਾਡਾ ਮਕਸਦ",
    "Making Agriculture": "ਖੇਤੀਬਾੜੀ ਨੂੰ ਬਣਾਉਣਾ",
    "More Connected.": "ਹੋਰ ਜੁੜਿਆ ਹੋਇਆ।",
    "FarmOrbit is designed to bridge the gap between traditional farming practices and modern technology. We aim to provide farmers with accessible information and digital tools that support informed decisions.": "FarmOrbit ਰਵਾਇਤੀ ਖੇਤੀ ਤਰੀਕਿਆਂ ਅਤੇ ਆਧੁਨਿਕ ਤਕਨਾਲੋਜੀ ਵਿਚਕਾਰ ਫ਼ਰਕ ਘਟਾਉਣ ਲਈ ਬਣਾਇਆ ਗਿਆ ਹੈ। ਸਾਡਾ ਮਕਸਦ ਕਿਸਾਨਾਂ ਨੂੰ ਆਸਾਨ ਜਾਣਕਾਰੀ ਅਤੇ ਡਿਜ਼ਿਟਲ ਸਾਧਨ ਦੇਣਾ ਹੈ ਜੋ ਸਹੀ ਫ਼ੈਸਲੇ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਨ।",
    "Easy-to-use digital tools": "ਵਰਤਣ ਵਿੱਚ ਆਸਾਨ ਡਿਜ਼ਿਟਲ ਸਾਧਨ",
    "Useful agricultural information": "ਲਾਭਦਾਇਕ ਖੇਤੀ ਜਾਣਕਾਰੀ",
    "Farmer-focused experience": "ਕਿਸਾਨ-ਕੇਂਦਰਿਤ ਅਨੁਭਵ",
    "Join FarmOrbit →": "FarmOrbit ਨਾਲ ਜੁੜੋ →",
    "YOUR FARMING JOURNEY STARTS HERE": "ਤੁਹਾਡੀ ਖੇਤੀ ਯਾਤਰਾ ਇੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ",
    "Let's Grow Something": "ਆਓ ਕੁਝ ਉਗਾਈਏ",
    "Great Together.": "ਮਿਲ ਕੇ ਵਧੀਆ।",
    "Take the next step towards a more informed and connected farming experience.": "ਹੋਰ ਜਾਣਕਾਰੀਪੂਰਨ ਅਤੇ ਜੁੜੇ ਹੋਏ ਖੇਤੀ ਅਨੁਭਵ ਵੱਲ ਅਗਲਾ ਕਦਮ ਚੁੱਕੋ।",
    "Get Started Today →": "ਅੱਜ ਹੀ ਸ਼ੁਰੂ ਕਰੋ →",
    "Join FarmOrbit and grow smarter.": "FarmOrbit ਨਾਲ ਜੁੜੋ ਅਤੇ ਸਮਝਦਾਰੀ ਨਾਲ ਖੇਤੀ ਕਰੋ।",
    "Account Type": "ਖਾਤੇ ਦੀ ਕਿਸਮ",
    "Farmer": "ਕਿਸਾਨ",
    "Buyer": "ਖਰੀਦਦਾਰ",
    "Agriculture Expert": "ਖੇਤੀ ਮਾਹਿਰ",
    "Already have an account?": "ਪਹਿਲਾਂ ਹੀ ਖਾਤਾ ਹੈ?",
    "No crops added yet.": "ਹਾਲੇ ਕੋਈ ਫ਼ਸਲ ਨਹੀਂ ਜੋੜੀ ਗਈ।",
    "Loading crops...": "ਫ਼ਸਲਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...",
    "Retry": "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
    "Search your crops": "ਆਪਣੀਆਂ ਫ਼ਸਲਾਂ ਖੋਜੋ",
    "Filter by type": "ਕਿਸਮ ਅਨੁਸਾਰ ਛਾਂਟੋ",
    "All Types": "ਸਾਰੀਆਂ ਕਿਸਮਾਂ",
    "Edit Crop": "ਫ਼ਸਲ ਸੋਧੋ",
    "No crops found. Try another name or type.": "ਕੋਈ ਫ਼ਸਲ ਨਹੀਂ ਮਿਲੀ। ਹੋਰ ਨਾਮ ਜਾਂ ਕਿਸਮ ਅਜ਼ਮਾਓ।",
    "Type:": "ਕਿਸਮ:",
    "Location:": "ਥਾਂ:",
    "Planted:": "ਬਿਜਾਈ:",
    "Edit": "ਸੋਧੋ",
    "Delete": "ਮਿਟਾਓ",
    "View and manage all your farms.": "ਆਪਣੇ ਸਾਰੇ ਖੇਤ ਵੇਖੋ ਅਤੇ ਪ੍ਰਬੰਧ ਕਰੋ।",
    "Add Farm": "ਖੇਤ ਜੋੜੋ",
    "Add a New Farm": "ਨਵਾਂ ਖੇਤ ਜੋੜੋ",
    "Enter your farm details and location.": "ਆਪਣੇ ਖੇਤ ਦਾ ਵੇਰਵਾ ਅਤੇ ਥਾਂ ਭਰੋ।",
    "Farm Name": "ਖੇਤ ਦਾ ਨਾਮ",
    "Region": "ਖੇਤਰ",
    "Choose region": "ਖੇਤਰ ਚੁਣੋ",
    "State / UT": "ਰਾਜ / ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼",
    "Choose state": "ਰਾਜ ਚੁਣੋ",
    "Area / District / Tehsil / Village": "ਇਲਾਕਾ / ਜ਼ਿਲ੍ਹਾ / ਤਹਿਸੀਲ / ਪਿੰਡ",
    "Farm Area": "ਖੇਤ ਦਾ ਰਕਬਾ",
    "Acres": "ਏਕੜ",
    "Hectares": "ਹੈਕਟੇਅਰ",
    "What do you grow on this farm?": "ਤੁਸੀਂ ਇਸ ਖੇਤ ਵਿੱਚ ਕੀ ਉਗਾਉਂਦੇ ਹੋ?",
    "Save Farm": "ਖੇਤ ਸੰਭਾਲੋ",
    "My Farm Atlas": "ਮੇਰੇ ਖੇਤਾਂ ਦਾ ਨਕਸ਼ਾ",
    "Choose a region, state and area to view the farms saved there.": "ਉੱਥੇ ਸੰਭਾਲੇ ਖੇਤ ਵੇਖਣ ਲਈ ਖੇਤਰ, ਰਾਜ ਅਤੇ ਇਲਾਕਾ ਚੁਣੋ।",
    "1. Select Region": "1. ਖੇਤਰ ਚੁਣੋ",
    "All regions": "ਸਾਰੇ ਖੇਤਰ",
    "2. Select State": "2. ਰਾਜ ਚੁਣੋ",
    "All states": "ਸਾਰੇ ਰਾਜ",
    "3. Select Area / District": "3. ਇਲਾਕਾ / ਜ਼ਿਲ੍ਹਾ ਚੁਣੋ",
    "All areas": "ਸਾਰੇ ਇਲਾਕੇ",
    "4. Select Farm": "4. ਖੇਤ ਚੁਣੋ",
    "All matching farms": "ਸਾਰੇ ਮਿਲਦੇ ਖੇਤ",
    "No farms match this location yet. Add a farm with the selected region, state and area.": "ਇਸ ਥਾਂ ਲਈ ਹਾਲੇ ਕੋਈ ਖੇਤ ਨਹੀਂ ਮਿਲਿਆ। ਚੁਣੇ ਖੇਤਰ, ਰਾਜ ਅਤੇ ਇਲਾਕੇ ਨਾਲ ਖੇਤ ਜੋੜੋ।",
    "Farm Locations": "ਖੇਤਾਂ ਦੀਆਂ ਥਾਵਾਂ",
    "Demo pins are placed in approximate rural/agricultural areas, not on verified farm plots. Save exact GPS coordinates for each real farm when available.": "ਡੈਮੋ ਪਿੰਨ ਲਗਭਗ ਪੇਂਡੂ/ਖੇਤੀ ਇਲਾਕਿਆਂ ਵਿੱਚ ਹਨ, ਪੱਕੇ ਖੇਤਾਂ ਉੱਤੇ ਨਹੀਂ। ਜਦੋਂ ਉਪਲਬਧ ਹੋਣ ਤਾਂ ਹਰ ਅਸਲੀ ਖੇਤ ਦੇ ਸਹੀ GPS ਨਿਰਦੇਸ਼ਾਂਕ ਸੰਭਾਲੋ।",
    "OpenStreetMap": "OpenStreetMap",
    "Clear filters": "ਫ਼ਿਲਟਰ ਸਾਫ਼ ਕਰੋ",
    "Click the Add Farm button to add your first farm.": "ਆਪਣਾ ਪਹਿਲਾ ਖੇਤ ਜੋੜਨ ਲਈ 'ਖੇਤ ਜੋੜੋ' ਬਟਨ ਦਬਾਓ।",
    "No farms found for this selection": "ਇਸ ਚੋਣ ਲਈ ਕੋਈ ਖੇਤ ਨਹੀਂ ਮਿਲਿਆ",
    "Try another area or clear the filters.": "ਹੋਰ ਇਲਾਕਾ ਅਜ਼ਮਾਓ ਜਾਂ ਫ਼ਿਲਟਰ ਸਾਫ਼ ਕਰੋ।",
    "Region:": "ਖੇਤਰ:",
    "State:": "ਰਾਜ:",
    "Area / District:": "ਇਲਾਕਾ / ਜ਼ਿਲ੍ਹਾ:",
    "Grows:": "ਉਗਾਈ ਜਾਂਦੀ ਫ਼ਸਲ:",
    "404 - Page not found": "404 - ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ",
    "The page you are looking for does not exist.": "ਤੁਸੀਂ ਜਿਸ ਪੰਨੇ ਨੂੰ ਲੱਭ ਰਹੇ ਹੋ, ਉਹ ਮੌਜੂਦ ਨਹੀਂ ਹੈ।",
    "Go to Home": "ਮੁੱਖ ਪੰਨੇ ਉੱਤੇ ਜਾਓ",
    "🌱 FARMORBIT AGRICULTURE": "🌱 FARMORBIT ਖੇਤੀਬਾੜੀ",
    "Crop Recommendation": "ਫ਼ਸਲ ਦੀ ਸਿਫ਼ਾਰਸ਼",
    "Find suitable crops based on your farming conditions.": "ਆਪਣੀਆਂ ਖੇਤੀ ਹਾਲਤਾਂ ਅਨੁਸਾਰ ਢੁੱਕਵੀਆਂ ਫ਼ਸਲਾਂ ਲੱਭੋ।",
    "🌿 Tell Us About Your Farm": "🌿 ਆਪਣੇ ਖੇਤ ਬਾਰੇ ਦੱਸੋ",
    "Answer these questions to find matching crops.": "ਢੁੱਕਵੀਆਂ ਫ਼ਸਲਾਂ ਲੱਭਣ ਲਈ ਇਨ੍ਹਾਂ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿਓ।",
    "1. Farming Season": "1. ਫ਼ਸਲ ਦਾ ਮੌਸਮ",
    "Select season": "ਮੌਸਮ ਚੁਣੋ",
    "Kharif": "ਸਾਉਣੀ",
    "Rabi": "ਹਾੜੀ",
    "2. Soil Type": "2. ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
    "Select soil": "ਮਿੱਟੀ ਚੁਣੋ",
    "Loamy": "ਦੋਮਟ",
    "Clayey": "ਚੀਕਣੀ",
    "Sandy": "ਰੇਤਲੀ",
    "Black": "ਕਾਲੀ",
    "3. Water Availability": "3. ਪਾਣੀ ਦੀ ਉਪਲਬਧਤਾ",
    "Select availability": "ਉਪਲਬਧਤਾ ਚੁਣੋ",
    "Low": "ਘੱਟ",
    "Medium": "ਦਰਮਿਆਨਾ",
    "High": "ਵੱਧ",
    "4. Temperature": "4. ਤਾਪਮਾਨ",
    "Select temperature": "ਤਾਪਮਾਨ ਚੁਣੋ",
    "Below 15°C": "15°C ਤੋਂ ਘੱਟ",
    "Above 25°C": "25°C ਤੋਂ ਵੱਧ",
    "5. Land Size": "5. ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ",
    "Select land size": "ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ ਚੁਣੋ",
    "Less than 1 acre": "1 ਏਕੜ ਤੋਂ ਘੱਟ",
    "1–5 acres": "1–5 ਏਕੜ",
    "More than 5 acres": "5 ਏਕੜ ਤੋਂ ਵੱਧ",
    "6. Farming Goal": "6. ਖੇਤੀ ਦਾ ਮਕਸਦ",
    "Select goal": "ਮਕਸਦ ਚੁਣੋ",
    "Food grains": "ਅਨਾਜ",
    "Oilseeds": "ਤੇਲ ਬੀਜ",
    "Cash crops": "ਨਕਦੀ ਫ਼ਸਲਾਂ",
    "Vegetables": "ਸਬਜ਼ੀਆਂ",
    "7. Crop Duration": "7. ਫ਼ਸਲ ਦੀ ਮਿਆਦ",
    "Select duration": "ਮਿਆਦ ਚੁਣੋ",
    "Short": "ਛੋਟੀ",
    "Long": "ਲੰਮੀ",
    "🌱 Find Suitable Crops": "🌱 ਢੁੱਕਵੀਆਂ ਫ਼ਸਲਾਂ ਲੱਭੋ",
    "Reset": "ਰੀਸੈੱਟ",
    "🌾 Recommended Crops": "🌾 ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀਆਂ ਫ਼ਸਲਾਂ",
    "No exact matches found. Try changing one or more answers.": "ਕੋਈ ਪੂਰਾ ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ। ਇੱਕ ਜਾਂ ਵੱਧ ਜਵਾਬ ਬਦਲ ਕੇ ਵੇਖੋ।",
    "Recommendations are based on sample data. Verify local soil, climate and agricultural guidance before planting.": "ਸਿਫ਼ਾਰਸ਼ਾਂ ਨਮੂਨਾ ਡਾਟਾ ਉੱਤੇ ਆਧਾਰਿਤ ਹਨ। ਬਿਜਾਈ ਤੋਂ ਪਹਿਲਾਂ ਸਥਾਨਕ ਮਿੱਟੀ, ਮੌਸਮ ਅਤੇ ਖੇਤੀ ਸਲਾਹ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
    "🌿 Explore Major Crops": "🌿 ਮੁੱਖ ਫ਼ਸਲਾਂ ਬਾਰੇ ਜਾਣੋ",
    "🌾 Mandi Market Prices": "🌾 ਮੰਡੀ ਦੇ ਭਾਅ",
    "Check available crop prices and compare mandi rates.": "ਉਪਲਬਧ ਫ਼ਸਲਾਂ ਦੇ ਭਾਅ ਵੇਖੋ ਅਤੇ ਮੰਡੀਆਂ ਦੇ ਰੇਟਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।",
    "Search Crop": "ਫ਼ਸਲ ਖੋਜੋ",
    "Search District / Mandi": "ਜ਼ਿਲ੍ਹਾ / ਮੰਡੀ ਖੋਜੋ",
    "Clear": "ਸਾਫ਼ ਕਰੋ",
    "Loading mandi prices...": "ਮੰਡੀ ਦੇ ਭਾਅ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...",
    "Try Again": "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
    "Latest Market Price": "ਤਾਜ਼ਾ ਮੰਡੀ ਭਾਅ",
    "No prices found": "ਕੋਈ ਭਾਅ ਨਹੀਂ ਮਿਲਿਆ",
    "Try another crop name or district/mandi name.": "ਫ਼ਸਲ ਜਾਂ ਜ਼ਿਲ੍ਹੇ/ਮੰਡੀ ਦਾ ਹੋਰ ਨਾਮ ਅਜ਼ਮਾਓ।",
    "Minimum Price": "ਘੱਟੋ-ਘੱਟ ਕੀਮਤ",
    "Maximum Price": "ਵੱਧ ਤੋਂ ਵੱਧ ਕੀਮਤ",
    "Modal Price": "ਮਾਡਲ ਕੀਮਤ",
    "Find crop prices in your area": "ਆਪਣੇ ਇਲਾਕੇ ਵਿੱਚ ਫ਼ਸਲਾਂ ਦੇ ਭਾਅ ਲੱਭੋ",
    "Enter a crop name, a district, or both, then click Search Prices.": "ਫ਼ਸਲ ਦਾ ਨਾਮ, ਜ਼ਿਲ੍ਹਾ ਜਾਂ ਦੋਵੇਂ ਭਰੋ, ਫਿਰ ਭਾਅ ਖੋਜੋ ਉੱਤੇ ਕਲਿੱਕ ਕਰੋ।",
    "Smart Tracker – Nearby Mandi Prices": "ਸਮਾਰਟ ਟ੍ਰੈਕਰ – ਨੇੜਲੀਆਂ ਮੰਡੀਆਂ ਦੇ ਭਾਅ",
    "Compare crop prices and find mandis offering better rates.": "ਫ਼ਸਲਾਂ ਦੇ ਭਾਅ ਦੀ ਤੁਲਨਾ ਕਰੋ ਅਤੇ ਵਧੀਆ ਰੇਟ ਵਾਲੀਆਂ ਮੰਡੀਆਂ ਲੱਭੋ।",
    "Use My Location": "ਮੇਰੀ ਥਾਂ ਵਰਤੋ",
    "Search by City": "ਸ਼ਹਿਰ ਰਾਹੀਂ ਖੋਜੋ",
    "Select Crop": "ਫ਼ਸਲ ਚੁਣੋ",
    "City / District": "ਸ਼ਹਿਰ / ਜ਼ਿਲ੍ਹਾ",
    "Nearby Radius": "ਨੇੜੇ ਦੀ ਦੂਰੀ",
    "10 km": "10 ਕਿਮੀ",
    "25 km": "25 ਕਿਮੀ",
    "50 km": "50 ਕਿਮੀ",
    "100 km": "100 ਕਿਮੀ",
    "200 km": "200 ਕਿਮੀ",
    "Compare Prices": "ਭਾਅ ਦੀ ਤੁਲਨਾ ਕਰੋ",
    "No nearby mandi records found. Try a larger radius, another crop, or City Search. Mandi coordinates may also be missing from the API.": "ਨੇੜਲੀ ਮੰਡੀ ਦਾ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ। ਵੱਧ ਦੂਰੀ, ਹੋਰ ਫ਼ਸਲ ਜਾਂ ਸ਼ਹਿਰ ਰਾਹੀਂ ਖੋਜ ਅਜ਼ਮਾਓ। API ਵਿੱਚ ਮੰਡੀ ਦੇ ਨਿਰਦੇਸ਼ਾਂਕ ਵੀ ਗੁੰਮ ਹੋ ਸਕਦੇ ਹਨ।",
    "Lowest Modal Price": "ਸਭ ਤੋਂ ਘੱਟ ਮਾਡਲ ਕੀਮਤ",
    "Highest Modal Price": "ਸਭ ਤੋਂ ਵੱਧ ਮਾਡਲ ਕੀਮਤ",
    "Price Difference": "ਕੀਮਤ ਦਾ ਫ਼ਰਕ",
    "Between listed mandis": "ਸੂਚੀਬੱਧ ਮੰਡੀਆਂ ਵਿਚਕਾਰ",
    "Mandi": "ਮੰਡੀ",
    "Distance": "ਦੂਰੀ",
    "Weather & Farm Conditions": "ਮੌਸਮ ਅਤੇ ਖੇਤ ਦੀਆਂ ਹਾਲਤਾਂ",
    "Understand the weather. Make more informed farming decisions.": "ਮੌਸਮ ਨੂੰ ਸਮਝੋ ਅਤੇ ਜਾਣਕਾਰੀ ਨਾਲ ਖੇਤੀ ਦੇ ਫ਼ੈਸਲੇ ਕਰੋ।",
    "Search an Indian city": "ਭਾਰਤੀ ਸ਼ਹਿਰ ਖੋਜੋ",
    "Fetching weather data...": "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਲਈ ਜਾ ਰਹੀ ਹੈ...",
    "Choose a city to get started": "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਸ਼ਹਿਰ ਚੁਣੋ",
    "Search for an Indian city to view its weather and farming insights.": "ਮੌਸਮ ਅਤੇ ਖੇਤੀ ਜਾਣਕਾਰੀ ਵੇਖਣ ਲਈ ਭਾਰਤੀ ਸ਼ਹਿਰ ਖੋਜੋ।",
    "Weather Alerts": "ਮੌਸਮ ਚੇਤਾਵਨੀਆਂ",
    "Conditions that may need your attention": "ਅਜਿਹੀਆਂ ਹਾਲਤਾਂ ਜਿਨ੍ਹਾਂ ਵੱਲ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ",
    "These are informational alerts generated by this app, not official government weather warnings.": "ਇਹ ਐਪ ਵੱਲੋਂ ਦਿੱਤੀਆਂ ਜਾਣਕਾਰੀ ਵਾਲੀਆਂ ਚੇਤਾਵਨੀਆਂ ਹਨ, ਸਰਕਾਰੀ ਮੌਸਮ ਚੇਤਾਵਨੀਆਂ ਨਹੀਂ।",
    "Smart Farming Recommendations": "ਸਮਾਰਟ ਖੇਤੀ ਸਿਫ਼ਾਰਸ਼ਾਂ",
    "Recommendations are general guidance. Crop type, growth stage, soil moisture and local agricultural advice should also be considered.": "ਇਹ ਆਮ ਸਲਾਹ ਹੈ। ਫ਼ਸਲ ਦੀ ਕਿਸਮ, ਵਾਧੇ ਦਾ ਪੜਾਅ, ਮਿੱਟੀ ਦੀ ਨਮੀ ਅਤੇ ਸਥਾਨਕ ਖੇਤੀ ਸਲਾਹ ਨੂੰ ਵੀ ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ।",
    "Sunny": "ਧੁੱਪ",
    "Partly Cloudy": "ਥੋੜ੍ਹੇ ਬੱਦਲ",
    "Cloudy": "ਬੱਦਲਵਾਈ",
    "Foggy": "ਧੁੰਦ",
    "Rainy": "ਮੀਂਹ",
    "Snowy": "ਬਰਫ਼ਬਾਰੀ",
    "Thunderstorm": "ਗਰਜ-ਤੂਫ਼ਾਨ",
    "Unavailable": "ਉਪਲਬਧ ਨਹੀਂ",
    "Please fill all required fields.": "ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਲਾਜ਼ਮੀ ਖਾਨੇ ਭਰੋ।",
    "Password must contain at least 8 characters.": "ਪਾਸਵਰਡ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 8 ਅੱਖਰ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।",
    "Passwords do not match.": "ਪਾਸਵਰਡ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ।",
    "Registration successful!": "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਫਲ!",
    "Please fill all the fields.": "ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਖਾਨੇ ਭਰੋ।",
    "Failed to add crop.": "ਫ਼ਸਲ ਜੋੜੀ ਨਹੀਂ ਜਾ ਸਕੀ।",
    "Cannot connect to the backend. Make sure the server is running.": "ਬੈਕਐਂਡ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਸਰਵਰ ਚੱਲ ਰਿਹਾ ਹੈ।",
    "Cannot connect to the backend. Make sure it is running.": "ਬੈਕਐਂਡ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਇਹ ਚੱਲ ਰਿਹਾ ਹੈ।",
    "Crop added successfully!": "ਫ਼ਸਲ ਸਫਲਤਾਪੂਰਵਕ ਜੋੜੀ ਗਈ!",
    "Failed to fetch crops.": "ਫ਼ਸਲਾਂ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕੀਆਂ।",
    "Home": "ਹੋਮ",
    "Weather": "ਮੌਸਮ",
    "Register": "ਰਜਿਸਟਰ",
    "Select language": "ਭਾਸ਼ਾ ਚੁਣੋ",
    "Main navigation": "ਮੁੱਖ ਨੇਵੀਗੇਸ਼ਨ",
    "Toggle navigation menu": "ਨੇਵੀਗੇਸ਼ਨ ਮੀਨੂ ਖੋਲ੍ਹੋ ਜਾਂ ਬੰਦ ਕਰੋ",
    "Smart Crop Management": "ਸਮਾਰਟ ਫ਼ਸਲ ਪ੍ਰਬੰਧਨ",
    "Organise your farming activities and explore crop recommendations based on your farming conditions.": "ਆਪਣੀਆਂ ਖੇਤੀ ਗਤੀਵਿਧੀਆਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ ਅਤੇ ਖੇਤੀ ਹਾਲਤਾਂ ਅਨੁਸਾਰ ਫ਼ਸਲਾਂ ਦੀਆਂ ਸਿਫ਼ਾਰਸ਼ਾਂ ਵੇਖੋ।",
    "Weather Insights": "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ",
    "Access weather information and understand how changing conditions may affect your farming activities.": "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਲਵੋ ਅਤੇ ਸਮਝੋ ਕਿ ਬਦਲਦੀਆਂ ਹਾਲਤਾਂ ਤੁਹਾਡੀ ਖੇਤੀ ਨੂੰ ਕਿਵੇਂ ਪ੍ਰਭਾਵਿਤ ਕਰ ਸਕਦੀਆਂ ਹਨ।",
    "Agricultural Insights": "ਖੇਤੀਬਾੜੀ ਜਾਣਕਾਰੀ",
    "Explore useful agricultural information and make more informed farming decisions.": "ਲਾਭਦਾਇਕ ਖੇਤੀ ਜਾਣਕਾਰੀ ਵੇਖੋ ਅਤੇ ਵਧੇਰੇ ਜਾਣਕਾਰੀ ਨਾਲ ਖੇਤੀ ਫ਼ੈਸਲੇ ਕਰੋ।",
    "Healthy crop growing in a field": "ਖੇਤ ਵਿੱਚ ਉੱਗਦੀ ਸਿਹਤਮੰਦ ਫ਼ਸਲ",
    "Weather monitoring over agricultural farmland": "ਖੇਤੀ ਵਾਲੀ ਜ਼ਮੀਨ ਉੱਤੇ ਮੌਸਮ ਦੀ ਨਿਗਰਾਨੀ",
    "Farmers sharing agricultural knowledge": "ਖੇਤੀ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਦੇ ਕਿਸਾਨ",
    "हिन्दी": "ਹਿੰਦੀ",
    "ਪੰਜਾਬੀ": "ਪੰਜਾਬੀ",
    "Select Language": "ਭਾਸ਼ਾ ਚੁਣੋ",
    "Your Profile": "ਤੁਹਾਡੀ ਪ੍ਰੋਫ਼ਾਈਲ",
    "Save": "ਸੰਭਾਲੋ",
    "Update": "ਅੱਪਡੇਟ ਕਰੋ",
    "Submit": "ਜਮ੍ਹਾਂ ਕਰੋ",
    "Enter crop name": "ਫ਼ਸਲ ਦਾ ਨਾਮ ਭਰੋ",
    "Enter crop type": "ਫ਼ਸਲ ਦੀ ਕਿਸਮ ਭਰੋ",
    "Enter field location": "ਖੇਤ ਦੀ ਥਾਂ ਭਰੋ",
    "Enter your full name": "ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਭਰੋ",
    "Enter your email": "ਆਪਣੀ ਈਮੇਲ ਭਰੋ",
    "Enter your phone number": "ਆਪਣਾ ਫ਼ੋਨ ਨੰਬਰ ਭਰੋ",
    "Enter your password": "ਆਪਣਾ ਪਾਸਵਰਡ ਭਰੋ",
    "Confirm Password": "ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
    "Password": "ਪਾਸਵਰਡ",
    "Remember me": "ਮੈਨੂੰ ਯਾਦ ਰੱਖੋ",
    "Forgot Password?": "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",
    "Show": "ਵਿਖਾਓ",
    "Hide": "ਲੁਕਾਓ",
    "Login to continue to FarmOrbit": "FarmOrbit ਜਾਰੀ ਰੱਖਣ ਲਈ ਲੌਗਇਨ ਕਰੋ",
    "Welcome Back": "ਜੀ ਆਇਆਂ ਨੂੰ",
    "Welcome to FarmOrbit": "FarmOrbit ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ",
    "Please enter a valid email address.": "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਭਰੋ।",
    "Login successful!": "ਲੌਗਇਨ ਸਫਲ!",
    "All": "ਸਭ",
    "Unknown Crop": "ਅਣਜਾਣ ਫ਼ਸਲ",
    "North India": "ਉੱਤਰੀ ਭਾਰਤ",
    "South India": "ਦੱਖਣੀ ਭਾਰਤ",
    "East India": "ਪੂਰਬੀ ਭਾਰਤ",
    "West India": "ਪੱਛਮੀ ਭਾਰਤ",
    "Central India": "ਮੱਧ ਭਾਰਤ",
    "North East India": "ਉੱਤਰ-ਪੂਰਬੀ ਭਾਰਤ",
    "15-25°C": "15-25°C",
    "Rain Chance": "ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ",
    "Humidity": "ਨਮੀ",
    "Wind": "ਹਵਾ",
    "Forecast": "ਪੂਰਵ ਅਨੁਮਾਨ",
    "Today": "ਅੱਜ",
    "Tomorrow": "ਕੱਲ੍ਹ",
    "Yesterday": "ਬੀਤਿਆ ਕੱਲ੍ਹ"
  }
};

const originalTextNodes = new WeakMap();
const lastTranslatedTextNodes = new WeakMap();
const originalElementAttributes = new WeakMap();
const lastTranslatedElementAttributes = new WeakMap();

function normaliseUiText(value) {
  return String(value).replace(/\\s+/g, " ").trim();
}

// ==================== LANGUAGE CONTEXT ====================

const LanguageContext = createContext();

// Region (state) -> language code. Add more states as you like.
const REGION_TO_LANGUAGE = {
  Punjab: "pa",
  Haryana: "hi",
  Rajasthan: "hi",
  "Himachal Pradesh": "hi",
  Delhi: "hi",
  "Uttar Pradesh": "hi",
  "Madhya Pradesh": "hi",
  Bihar: "hi",
  Uttarakhand: "hi",
};

// state name -> language ("en" for any state we don't know), null if no name
function languageForRegion(region) {
  if (!region) return null;
  const key = Object.keys(REGION_TO_LANGUAGE).find(
    (r) => r.toLowerCase() === region.toLowerCase()
  );
  return key ? REGION_TO_LANGUAGE[key] : "en";
}

function getGpsPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("no geolocation"));
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 10000,
      maximumAge: 10 * 60 * 1000,
    });
  });
}

// coordinates -> state name (free reverse-geocoding, no API key)
async function regionFromCoords(lat, lon, signal) {
  const url =
    "https://api.bigdatacloud.net/data/reverse-geocode-client" +
    `?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("reverse geocode failed");
  const data = await res.json();
  return data.principalSubdivision;
}

// ---- Method 2: IP (approximate, no permission) - used as fallback ----
async function regionFromIp(signal) {
  const res = await fetch("https://ipapi.co/json/", { signal });
  if (!res.ok) throw new Error("ip lookup failed");
  const data = await res.json();
  return data.region;
}

// GPS first -> IP fallback -> null (caller keeps default English)
async function detectLanguage(signal) {
  try {
    const pos = await getGpsPosition();
    const region = await regionFromCoords(
      pos.coords.latitude,
      pos.coords.longitude,
      signal
    );
    const lang = languageForRegion(region);
    if (lang) return lang;
  } catch (err) {
    // permission denied / timeout / network error -> try IP below
  }
  try {
    return languageForRegion(await regionFromIp(signal));
  } catch (err) {
    return null;
  }
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");
  const [isReady, setIsReady] = useState(false);
  const [autoDetected, setAutoDetected] = useState(false); // true if language came from location

  useEffect(() => {
    const controller = new AbortController();

    const init = async () => {
      const saved = localStorage.getItem("language");

      if (saved && translations[saved]) {
        // User already chose a language before -> always respect it
        setLanguage(saved);
        setIsReady(true);
        return;
      }

      // First visit: show the page right away (don't wait for the permission
      // popup), then switch language when location comes back.
      setIsReady(true);
      const detected = await detectLanguage(controller.signal);
      

      // ignore result if page closed, or user picked a language meanwhile
      if (controller.signal.aborted || localStorage.getItem("language")) return;
      if (detected && translations[detected]) {
        setLanguage(detected);
        setAutoDetected(true);
        // not saved to localStorage: only a manual choice becomes permanent
      }
    };

    init();
    return () => controller.abort();
  }, []);


  // Apply the selected language to static UI copy on every route, including
  // content rendered later by lazy-loaded pages and dynamic React components.
  useEffect(() => {
    if (!isReady || typeof document === "undefined") return;

    const attributeNames = ["placeholder", "title", "aria-label", "alt"];
    const translateValue = (value) => {
      const source = normaliseUiText(value);
      const direct = UI_TRANSLATIONS[language]?.[source];
      if (direct != null) return direct;

      // Reuse the existing keyed translation catalogue for terms already
      // translated elsewhere in the project (crop names, weather labels, etc.).
      const entry = Object.entries(translations.en).find(
        ([key, englishValue]) => englishValue === source && translations[language]?.[key] != null
      );
      return entry ? translations[language][entry[0]] : value;
    };

    const translateTextNode = (node) => {
      if (!node || node.nodeType !== Node.TEXT_NODE) return;
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, textarea, code, pre, [data-no-translate]")) return;

      const lastApplied = lastTranslatedTextNodes.get(node);
      if (!originalTextNodes.has(node) || (lastApplied !== undefined && node.nodeValue !== lastApplied)) {
        originalTextNodes.set(node, node.nodeValue);
      }

      const original = originalTextNodes.get(node);
      const leading = original.match(/^\\s*/)?.[0] || "";
      const trailing = original.match(/\\s*$/)?.[0] || "";
      const core = original.slice(leading.length, original.length - trailing.length || undefined);
      const translated = translateValue(core);
      const nextValue = translated === core ? original : `${leading}${translated}${trailing}`;

      if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
      lastTranslatedTextNodes.set(node, nextValue);
    };

    const translateElement = (element) => {
      if (!(element instanceof Element)) return;
      if (!originalElementAttributes.has(element)) originalElementAttributes.set(element, {});
      if (!lastTranslatedElementAttributes.has(element)) lastTranslatedElementAttributes.set(element, {});

      const originals = originalElementAttributes.get(element);
      const lastApplied = lastTranslatedElementAttributes.get(element);

      attributeNames.forEach((name) => {
        if (!element.hasAttribute(name)) return;
        const current = element.getAttribute(name);
        if (!(name in originals) || (name in lastApplied && current !== lastApplied[name])) {
          originals[name] = current;
        }
        const translated = translateValue(originals[name]);
        if (current !== translated) element.setAttribute(name, translated);
        lastApplied[name] = translated;
      });
    };

    const translateTree = (root) => {
      if (root.nodeType === Node.TEXT_NODE) {
        translateTextNode(root);
        return;
      }
      if (!(root instanceof Element || root instanceof Document)) return;
      if (root instanceof Element) translateElement(root);

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) translateTextNode(node);

      if (root.querySelectorAll) root.querySelectorAll("*").forEach(translateElement);
    };

    translateTree(document.body);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "characterData") {
          translateTextNode(mutation.target);
        } else if (mutation.type === "attributes") {
          translateElement(mutation.target);
        } else {
          mutation.addedNodes.forEach(translateTree);
        }
      });
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: attributeNames,
    });

    return () => observer.disconnect();
  }, [language, isReady]);

  const changeLanguage = (lang) => {
    if (!translations[lang]) return; // ignore unknown language codes
    setLanguage(lang);
    setAutoDetected(false);
    localStorage.setItem("language", lang);
  };

  const t = (key) => translations[language]?.[key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: changeLanguage, t, isReady, autoDetected }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// ==================== CUSTOM HOOK ====================

export const useLanguage = () => useContext(LanguageContext);