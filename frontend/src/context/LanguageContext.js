import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    login: 'Login',
    register: 'Register',
    username: 'Username',
    email: 'Email',
    password: 'Password',
    welcomeBack: 'Welcome back',
    createAccount: 'Create your account',
    feed: 'Feed',
    post: 'Post',
    shareMind: "Share what's on your mind...",
    commentPlaceholder: 'Write a comment...',
    reply: 'Reply',
    settings: 'Settings',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    terms: 'Terms & Conditions',
    logout: 'Logout',
    profile: 'Profile',
    followers: 'Followers',
    following: 'Following',
    posts: 'Posts',
    loginSub: 'Simple conversations, shared in real time.',
    registerSub: 'Join the conversation in seconds.',
    noPosts: 'No posts yet.',
    myPosts: 'My Posts',
    viewTerms: 'View Terms & Conditions',
    hideTerms: 'Hide Terms',
    t1: '1. Usage: Wave is a social media platform for sharing thoughts and connecting with others.',
    t2: '2. Privacy: Your data is stored securely. We do not sell your personal information.',
    t3: '3. Content: Be respectful. Any abusive or illegal content will be removed.',
    t4: '4. Account: You are responsible for maintaining the confidentiality of your password.',
    loginBtnSub: 'Enter your email and password to sign in.',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    postingAs: 'Posting as',
    comments: 'comments',
  },
  ta: {
    login: 'உள்நுழைய',
    register: 'பதிவு செய்ய',
    username: 'பயனர் பெயர்',
    email: 'மின்னஞ்சல்',
    password: 'கடவுச்சொல்',
    welcomeBack: 'மீண்டும் வரவேற்கிறோம்',
    createAccount: 'உங்கள் கணக்கை உருவாக்கவும்',
    feed: 'பதிவுகள்',
    post: 'பதிவு செய்',
    shareMind: 'உங்கள் மனதில் உள்ளதை பகிர்ந்து கொள்ளுங்கள்...',
    commentPlaceholder: 'கருத்து எழுதுங்கள்...',
    reply: 'பதில்',
    settings: 'அமைப்புகள்',
    theme: 'தீம்',
    light: 'வெளிச்சம்',
    dark: 'இருள்',
    language: 'மொழி',
    terms: 'விதிமுறைகள் & நிபந்தனைகள்',
    logout: 'வெளியேறு',
    profile: 'சுயவிவரம்',
    followers: 'பின்தொடர்பவர்கள்',
    following: 'பின்தொடர்கிறார்',
    posts: 'பதிவுகள்',
    loginSub: 'எளிய உரையாடல்கள், நிகழ்நேரத்தில் பகிரப்படுகின்றன.',
    registerSub: 'நொடிகளில் உரையாடலில் இணையுங்கள்.',
    noPosts: 'இன்னும் பதிவுகள் இல்லை.',
    myPosts: 'எனது பதிவுகள்',
    viewTerms: 'விதிமுறைகளைப் பார்',
    hideTerms: 'விதிமுறைகளை மறை',
    t1: '1. பயன்பாடு: Wave என்பது எண்ணங்களைப் பகிரவும் மற்றவர்களுடன் இணையவும் ஒரு சமூக ஊடக தளம்.',
    t2: '2. தனியுரிமை: உங்கள் தரவு பாதுகாப்பாக சேமிக்கப்படுகிறது. உங்கள் தனிப்பட்ட தகவலை நாங்கள் விற்க மாட்டோம்.',
    t3: '3. உள்ளடக்கம்: மரியாதையாக இருங்கள். எந்தவொரு அவமதிப்பான அல்லது சட்டவிரோத உள்ளடக்கமும் நீக்கப்படும்.',
    t4: '4. கணக்கு: உங்கள் கடவுச்சொல்லின் ரகசியத்தைப் பராமரிக்கும் பொறுப்பு உங்களுடையது.',
    loginBtnSub: 'உள்நுழைய உங்கள் மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.',
    noAccount: 'கணக்கு இல்லையா?',
    hasAccount: 'ஏற்கனவே கணக்கு உள்ளதா?',
    postingAs: 'பதிவு செய்பவர்',
    comments: 'கருத்துகள்',
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');

  const changeLanguage = (newLang) => {
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);