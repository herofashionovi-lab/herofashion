import React, { useState } from 'react';

const styles = `
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Georgia, serif; background: #fff7fa; color: #553b45; }
header { background: #f9e3ec; padding: 22px 7%; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #d4ad70; }
.logo { color: #a77a42; font-size: 27px; font-weight: bold; letter-spacing: 2px; }
nav a { color: #795a4c; text-decoration: none; margin-left: 20px; }
.hero { text-align: center; padding: 75px 20px; background: linear-gradient(135deg,#fce9f0,#fff9f5); }
.hero h1 { color: #ad814a; font-size: 43px; margin-bottom: 15px; }
.hero p { font-size: 17px; margin-bottom: 25px; }
button { background: linear-gradient(135deg,#c69a60,#e3c28d); color: white; border: none; padding: 13px 27px; border-radius: 25px; cursor: pointer; font-size: 15px; margin-top: 12px; }
button:hover { opacity: .85; }
section { padding: 55px 8%; text-align: center; }
h2 { color: #aa7d48; margin-bottom: 18px; font-size: 30px; }
.card { background: white; padding: 28px; border: 1px solid #e6c9a2; border-radius: 15px; max-width: 550px; margin: 25px auto; box-shadow: 0 5px 20px #d9b8c322; }
input { width: 100%; padding: 13px; margin: 10px 0; border: 1px solid #d9b98c; border-radius: 8px; font-size: 15px; }
.option { background: #fff1f5; padding: 15px; border: 1px solid #e8c9d4; border-radius: 10px; margin: 12px 0; cursor: pointer; transition: .2s; }
.option:hover { background: #f6dce7; }
.option.selected { background: #efd5df; border: 2px solid #bd9258; font-weight: bold; }
.hidden { display: none; }
table { width: 100%; border-collapse: collapse; margin-top: 20px; background: white; }
th,td { border: 1px solid #e5c9a4; padding: 14px 8px; }
th { background: #f5e2e9; color: #986d3d; }
.progress { background: #f0dce4; height: 8px; border-radius: 10px; margin: 20px 0; }
.progress-bar { background: #c49a60; height: 8px; border-radius: 10px; }
footer { background: #f6e2e9; padding: 30px; text-align: center; color: #987044; border-top: 1px solid #d4ad70; }
.small { font-size: 12px; color: #947e81; margin-top: 10px; }
@media(max-width:600px) { header { flex-direction: column; gap: 15px; } nav a { margin: 0 7px; font-size: 13px; } .hero h1 { font-size: 32px; } section { padding: 40px 5%; } }
`;

export default function App() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [loginStage, setLoginStage] = useState('login');
  const [quizStarted, setQuizStarted] = useState(false);
  const [step, setStep] = useState(1);
  const [skin, setSkin] = useState('');
  const [benefit, setBenefit] = useState('');
  const [price, setPrice] = useState('');

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  function sendOTP() {
    if (name.trim().length < 2) return alert('Please enter your name');
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) return alert('Enter a valid 10 digit Indian mobile number');
    setLoginStage('otp');
    alert('Demo OTP: 123456');
  }

  function verifyOTP() {
    if (otp !== '123456') return alert('Incorrect OTP. Try 123456');
    alert('Welcome to Ovibyovieya!');
    setQuizStarted(true);
    setTimeout(() => scrollTo('skin'), 50);
  }

  function nextStep(next) {
    if (next === 2 && !skin) return alert('Please select your skin type');
    if (next === 3 && !benefit) return alert('Please select your skin benefit');
    setStep(next);
  }

  function showResult() {
    if (!price) return alert('Please select your budget');
    setStep(4);
  }

  const suggestions = {
    Normal: 'Maintain your natural skin balance with gentle cleansing and moisturising.',
    Dry: 'Look for hydrating ingredients such as hyaluronic acid and ceramides.',
    Oily: 'Consider lightweight, non-comedogenic moisturisers and gentle cleansing.',
    Sensitive: 'Choose gentle, fragrance-free products and patch test before use.'
  };

  const options = (items, selected, choose) => items.map(([value, label]) => (
    <div key={value} className={`option ${selected === value ? 'selected' : ''}`} onClick={() => choose(value)}>{label}</div>
  ));

  return <>
    <style>{styles}</style>
    <header>
      <div className="logo">OVIBYOVIEYA</div>
      <nav>
        <a href="#home">Home</a>
        <a href="#login">Login</a>
        <a href="#skin">Skin Care</a>
      </nav>
    </header>

    <div className="hero" id="home">
      <h1>Discover Your Royal Glow</h1>
      <p>Luxury skincare. Beautiful skin. Timeless confidence.</p>
      <button onClick={() => scrollTo('login')}>Discover Your Skin</button>
    </div>

    <section id="login">
      <h2>Welcome to Ovibyovieya</h2>
      <p>Start your personalised skincare journey.</p>
      {loginStage === 'login' ? <div className="card">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter Your Name" />
        <input value={mobile} onChange={e => setMobile(e.target.value)} type="tel" maxLength="10" placeholder="Enter Mobile Number" />
        <button onClick={sendOTP}>Get OTP</button>
        <p className="small">Demo website: OTP is simulated, not sent by SMS.</p>
      </div> : <div className="card">
        <h3>Verify Your Number</h3>
        <p>Enter the demo OTP: 123456</p>
        <input value={otp} onChange={e => setOtp(e.target.value)} maxLength="6" placeholder="Enter OTP" />
        <button onClick={verifyOTP}>Verify & Continue</button>
      </div>}
    </section>

    {quizStarted && <section id="skin">
      <h2>Find Your Perfect Skin Care</h2>
      <p>Complete these 3 simple steps.</p>
      <div className="card">
        <div className="progress"><div className="progress-bar" style={{ width: step === 4 ? '100%' : `${step * 33.33}%` }} /></div>

        {step === 1 && <div>
          <h3>STEP 1: What is your skin type?</h3>
          {options([['Normal','Normal Skin'],['Dry','Dry Skin'],['Oily','Oily Skin'],['Sensitive','Sensitive Skin']], skin, setSkin)}
          <button onClick={() => nextStep(2)}>Next Step</button>
        </div>}

        {step === 2 && <div>
          <h3>STEP 2: What benefits are you looking for?</h3>
          {options([['Hydration','Deep Hydration'],['Glow','Natural Glow'],['Oil Control','Oil Control'],['Gentle Care','Gentle Skin Care']], benefit, setBenefit)}
          <button onClick={() => nextStep(3)}>Next Step</button>
        </div>}

        {step === 3 && <div>
          <h3>STEP 3: Choose Your Budget</h3>
          {options([['Below ₹500','Below ₹500'],['₹500 - ₹1000','₹500 - ₹1000'],['₹1000 - ₹1500','₹1000 - ₹1500'],['Above ₹1500','Above ₹1500']], price, setPrice)}
          <button onClick={showResult}>View My Results</button>
        </div>}

        {step === 4 && <div>
          <h2>Your Beauty Profile</h2>
          <h1 style={{ color: '#bd9258', fontSize: 55 }}>100</h1>
          <p>Personalisation Completion Score / 100</p>
          <div>
            <p><b>Your Skin Type:</b> {skin}</p>
            <p><b>Your Desired Benefit:</b> {benefit}</p>
            <p><b>Your Budget:</b> {price}</p>
          </div>
          <h3 style={{ marginTop: 25 }}>Your Skincare Suggestions</h3>
          <p>{suggestions[skin]} Your selected goal is {benefit}.</p>
          <button onClick={() => location.reload()}>Start Again</button>
        </div>}
      </div>
    </section>}

    <section id="comparison">
      <h2>Why Choose Ovibyovieya?</h2>
      <p>Discover value, quality and care in every product.</p>
      <div className="card">
        <table>
          <tbody>
            <tr><th>Features</th><th>Other Brands</th><th>Ovibyovieya</th></tr>
            <tr><td>Skin Type Selection</td><td>Varies by brand</td><td>Skin-based guidance</td></tr>
            <tr><td>Product Benefits</td><td>Varies by product</td><td>Clear benefit details</td></tr>
            <tr><td>Pricing</td><td>Market dependent</td><td>Affordable options</td></tr>
            <tr><td>Customer Care</td><td>Brand dependent</td><td>Personalised guidance</td></tr>
          </tbody>
        </table>
        <p className="small">General brand comparison. Update this table with verified competitor and Ovibyovieya product data.</p>
      </div>
    </section>

    <footer>
      <h2>OVIBYOVIEYA</h2>
      <p>Beauty Begins With The Right Care.</p>
      <p>© 2026 Ovibyovieya. All Rights Reserved.</p>
    </footer>
  </>;
}
