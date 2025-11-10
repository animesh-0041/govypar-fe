import React, { useRef, useState } from 'react'
import {motion} from "framer-motion";
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { ToastContainer, Flip, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function BusinessLoans () {
    // -----------------------------NumberNotify-------------------
    const NumberNotify = () => {
      toast.success('Thanks for filing, our team will connect soon', {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Flip,
        });
    }
    
      // --------------------------------------------subscribe to our newsletter--------------------------------
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_2shjaqt', 
        'template_yb1ikfz', 
        form.current, {
        publicKey: 'KapdrjZ67SvjEm1Jl',
      })
      .then(
        () => {
          toast.success('Subscribed', {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Flip,
            });
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  // --------------------------------------------contact---------------------------
  const[user, setUser] = useState(
    {
        Name: '', Number:'', Message:''
    }
  )
  // const [errorMsg, setErrorMsg] = useState("");
  let name, value
  const data = (e) =>
  {
    console.log(user)
    name = e.target.name;
    value = e.target.value;
    setUser({...user, [name]:value});
  }
  const getdata = async (e) => 
  {
  if (!user.Name || !user.Number || !user.Message) {
    // setErrorMsg("Fill all fields");
    return;
  }
    // setErrorMsg("");
    
    const{Name, Number, Message} = user;
    e.preventDefault();
    const options = {
        method: 'POST',
        headers: {
            'Content-type' : 'application/json'
        },
        body: JSON.stringify({
            Name, Number, Message
        })
    }
    const res = await fetch(
        'https://govyapar-contact-default-rtdb.firebaseio.com/UserData.json',
        options
        )
        if(res)
        {
          toast.success('Message sent successfully', {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Flip,
            });
        }
        else
        {
            alert("Error Ocurred")
        }
      }

      window.scrollTo(0,0);
  return (
    <>
   <div className=''>
    <a href='https://wa.me/919808030923'>
    <img src='WhatsappIcon.png' className='fixed w-[28%] md:w-[13%] lg:w-[10%] right-0 top-[520px] md:top-[470px] z-10' alt=''/></a>
     <Link to ="/scheduleCall"><button className='text-white bg-yellow-600 border-2 border-black p-2 rounded-full cursor-pointer z-20 fixed w-[40%] sm:w-[20%] md:w-[24%] lg:w-[20%] xl:w-[16%] right-3 top-[520px] md:top-[470px] overflow-hidden mt-16 sm:mt-24 xl:mt-24 text-xs md:text-lg'><i className="fa fa-clock text-white text-xs md:text-lg"></i> Schedule a Call</button></Link>
    </div>
{/* -----------------------------------Business Loan-------------------------- */}
<motion.section
    initial={{x:-100, opacity:0}}
    whileInView={{x:0, opacity:1}}
    transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:1}, ease:"easeIn", duration:1}}
    className='container max-w-full mx-0 pt-32 md:pt-40 md:px-10 xl:px-36 scroll-smooth'>
  <div className='md:float-right md:pl-10 md:w-[60%] md:block hidden'>
      <h1 className='pb-3 text-left text-xl sm:text-2xl lg:text-2xl font-bold text-yellow-500 leading-tight md:px-10'>Unlock Best Business Loan Offers for meeting your Capital Requirements</h1>
        <motion.ul
       initial={{x:-100, opacity:0}}
        whileInView={{x:0, opacity:1}}
        transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:0.8}, ease:"easeIn", duration:1}}
        className="text-lg font-semibold text-black space-y-2 md:px-10">
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Best Offers from 10+ lenders</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Hassle-Free Documentation</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Quick Disbursal</li>
      </motion.ul>
      <form className="space-y-2 md:px-10 pt-10">
            <lable>Mobile Number</lable><br/>
      <input 
      type="text" 
      placeholder="Enter Phone Number" 
      maxLength={10}
      name="Number" 
      // value={number.Number} 
      required 
      // onChange={numberData}
      className="text-black border-1 border-black items-center py-2 w-[60%] mr-2" /><br/>
      <button 
      onClick={NumberNotify}
      type="submit" 
      className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-md shadow-black-md text-sm hover:scale-105 duration-300 ease-in">Proceed</button>
        <ToastContainer
      position="top-center"
      autoClose={4000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
      transition= {Flip}
      />
      </form>
      </div>
      <div className=''>
      <h1 className='pb-5 text-center text-4xl sm:text-5xl lg:text-6xl font-bold text-yellow-500 leading-tight md:hidden block'>Business Loan</h1>
      
        <h1 className='text-4xl md:text-4xl lg:text-6xl font-bold text-yellow-500 leading-tight md:block hidden'>Business Loan</h1>
    
        <p className='text-md lg:text-lg text-justify pt-4'>
        Every business needs capital to grow and at Govyapar, we ensure you get the best of what you need. Whether you are launching or expanding your business, we pledge to give you best business loan offers.
        </p>
        <br/>
        <img src="Business Loan main.jpg" className='md:w-[40%] lg:w-[30%] px-4 pt-2' alt=''/>
  </div>

  <div className='md:float-right md:pl-10 md:w-[60%] md:hidden block'>
      <form className="space-y-2 md:px-10">
            <lable>Mobile Number</lable><br/>
      <input 
      type="text" 
      placeholder="Enter Phone Number" 
      maxLength={10}
      name="Number" 
      // value={number.Number} 
      required 
      // onChange={numberData}
      className="text-black border-1 border-black items-center py-2 w-full mr-2" /><br/>
      <button 
      onClick={NumberNotify}
      type="submit" 
      className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-md shadow-black-md text-sm hover:scale-105 duration-300 ease-in">Proceed</button>
        <ToastContainer
      position="top-center"
      autoClose={4000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
      transition= {Flip}
      />
      </form>
      <h1 className='text-md font-semibold text-yellow-500 md:px-10'>Features & Benefits</h1>
      <motion.ul
       initial={{x:-100, opacity:0}}
        whileInView={{x:0, opacity:1}}
        transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:0.8}, ease:"easeIn", duration:1}}
        className="text-sm font-semibold text-black md:px-10">
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Both secured & unsecured loans are available</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Loan amount: Unsecured loan - Up to Rs 1 crore; Secured loans - Up to Rs 5 crore</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Loan tenure: Unsecured loan – Up to 5 years; Secured loans - Up to 15 years</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Unsecured loan facilities include term loans & working capital loans</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Secured loan facilities include Cash Credit A/c & Working Capital Loans</li>
      </motion.ul>

      <h1 className='text-md font-semibold text-yellow-500 md:px-10'>Business Loan Eligibility</h1>
      <motion.ul
       initial={{x:-100, opacity:0}}
        whileInView={{x:0, opacity:1}}
        transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:0.8}, ease:"easeIn", duration:1}}
        className="text-sm font-semibold text-black md:px-10">
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Age: 21 - 60 years</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Business Vintage:1 year & above</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Credit Score: A credit score of 675 & above increase the chances of loan approval and at lower interest rates</li>
      </motion.ul>
      </div>
    </motion.section>

{/* ----------------------------------------Features & Benefits----------------------------- */}
<div className='container max-w-full mx-0 md:mt-20 xl:pl-60 pt-20 xl:px-60 md:px-32 scroll-smooth items-center'>
  <h1 className='text-md lg:text-xl text-center font-semibold text-yellow-500'>Features & Benefits</h1>
  <motion.ul 
    initial={{y:100, opacity:0}}
    whileInView={{y:0, opacity:1}}
    transition={{delay:0.2, y:{type:"spring", stiffness:60}, opacity:{duration:0.}, ease:"easeIn", duration:1}}
    className="grid grid-rows-5 md:grid-cols-1 md:grid-rows-5 lg:grid-cols-1 gap-2 pt-2">

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'>Both secured & unsecured loans are available</p>
    </li>

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'>Loan amount: Unsecured loan - Up to Rs 1 crore; Secured loans - Up to Rs 5 crore</p>
    </li>

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'> Loan tenure: Unsecured loan – Up to 5 years; Secured loans - Up to 15 years</p>
    </li>

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'>Unsecured loan facilities include term loans & working capital loans.</p>
    </li>

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'>Secured loan facilities include Cash Credit A/c & Working Capital Loans</p>
    </li>
    </motion.ul>
    

    <h1 className='text-md lg:text-xl text-center font-semibold text-yellow-500 pt-10'>Business Loan Eligibility</h1>
    <motion.ul 
    initial={{y:100, opacity:0}}
    whileInView={{y:0, opacity:1}}
    transition={{delay:0.2, y:{type:"spring", stiffness:60}, opacity:{duration:0.}, ease:"easeIn", duration:1}}
    className="grid grid-rows-3 md:grid-cols-1 md:grid-rows-3 lg:grid-cols-1 gap-2 pt-2">
        <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'> Age: 21 - 60 years</p>
    </li>

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'>Business Vintage:1 year & above</p>
    </li>

    <li className="p-3 shadow-lg rounded-md cursor-pointer md:hover:-translate-x-1 border-1 border-black ease-in duration-300 hover:scale-105">
      <p className='text-sm text-black'>Credit Score: A credit score of 675 & above increase the chances of loan approval and at lower interest rates</p>
    </li>
    </motion.ul>
      </div>
    {/* ------------------------------------------------Apply now in 3 easy steps:--------------------------------- */}
    <motion.section 
        initial={{x:-100, opacity:0}}
        whileInView={{x:0, opacity:1}}
        transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:0.8}, ease:"easeIn", duration:1}}
        className='container max-w-full mx-0 md:mt-20 xl:pl-60 pt-20 xl:px-40 md:px-16 scroll-smooth'>
        <img src="./Business mail steps.jpg" className='md:float-right md:w-[40%] lg:w-[45%] lg:px-20 xl:px-32' alt=''/>
        <h1 className='text-lg md:text-2xl font-semibold text-yellow-500'>Apply now in 3 easy steps:</h1>
        <p><motion.ul
       initial={{x:-100, opacity:0}}
        whileInView={{x:0, opacity:1}}
        transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:0.8}, ease:"easeIn", duration:1}}
        className="text-lg font-semibold text-black pt-3 overflow-hidden">
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Enter your personal, business & bank details to get a fair loan offer</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Accept the loan offer & complete your documentation & KYC</li>
        <li className='style-none'><i className="fas fa-check-circle text-yellow-500"></i> Choose from flexible repayment options and start receiving funds</li>
      </motion.ul>
    </p>
    </motion.section>

    {/* -------------------------------------------Why Govyapar---------------------------------- */}
    <section  className='container max-w-full mx-0 mt-5 md:mt-20 pt-10 xl:px-40 py-4 md:px-20 scroll-smooth bg-black overflow-hidden'>
             <h1 className='text-2xl md:text-3xl font-semibold text-center text-yellow-500 pb-5'>Why Govyapar</h1>
             <motion.ul 
             initial={{x:-100, opacity:0}}
             whileInView={{x:0, opacity:1}}
             transition={{delay:0.10, x:{type:"spring", stiffness:60}, opacity:{duration:0.8}, ease:"easeIn", duration:1}}
             className='grid grid-cols-2 grid-rows-3 md:grid-cols-3 md:grid-rows-3 gap-3 md:gap-6 md:space-y-2'>

              <li className='md:flex md:space-x-5'>
                <img src='time_5843071.png' className='bg-white shadow-sm border-1 p-2 md:p-4 rounded-lg w-[40%] md:w-[25%]' alt=''/>
                <h1 className='text-lg lg:text-xl text-white pt-2'>Apply in few minutes</h1>
              </li>

              <li className='md:flex md:space-x-5'>
                <img src='charging_9148372.png' className='bg-white shadow-sm border-1 p-2 md:p-4 rounded-lg w-[40%] md:w-[25%]' alt=''/>
                <h1 className='text-lg lg:text-xl text-white pt-2'>Fast Approval</h1>
              </li>

              <li className='md:flex md:space-x-5'>
                <img src='money_12714253.png' className='bg-white shadow-sm border-1 p-2 md:p-4 rounded-lg w-[40%] md:w-[25%]' alt=''/>
                <h1 className='text-lg lg:text-md :text-xl text-white pt-2'>Tenure up to 60 months</h1>
              </li>

              <li className='md:flex md:space-x-5'>
                <img src='safe-box_2506920.png' className='bg-white shadow-sm border-1 p-2 md:p-4 rounded-lg w-[40%] md:w-[25%]' alt=''/>
                <h1 className='text-lg lg:text-md :text-xl text-white pt-2'>Get money in 2-4 working days</h1>
              </li>

              <li className='md:flex md:space-x-5'>
                <img src='placeholder_819814.png' className='bg-white shadow-sm border-1 p-2 md:p-4 rounded-lg w-[40%] md:w-[25%]' alt=''/>
                <h1 className='text-lg lg:text-md :text-xl text-white pt-2'>No Branch Visit</h1>
                </li>

                <li className='md:flex md:space-x-5'>
                <img src='certificate_9039471.png' className='bg-white shadow-sm border-1 p-2 md:p-4 rounded-lg w-[40%] md:w-[25%]' alt=''/>
                <h1 className='text-lg lg:text-md :text-xl text-white pt-2'>An ISO certified company</h1>
                </li>
             </motion.ul>

    </section>

    {/* --------------------------------------Our Partners In Growth------------------------------ */}
   <div className='mx-auto lg:px-10 pt-20 pb-10'>
   <h1 className='text-3xl md:text-5xl font-bold text-center'>Our Partners In Growth</h1>
    <motion.ul
      initial={{y:100, opacity:0}}
      whileInView={{y:0, opacity:1}}
      transition={{delay:0.20, y:{type:"spring", stiffness:30}, opacity:{duration:6.0}, ease:"easeIn", duration:1}} 
      className='grid grid-cols-3 grid-rows-1 pt-5 xl:px-20 mx-auto justify-center'>
      <img src="Incred_1.png" alt="" className='md:w-[50%]'/>
      <img src="Cashe_1.png" alt="" className='md:w-[50%]'/>
      <img src="TataCap.png" alt="" className='md:w-[50%]'/>
      <img src="tvs-lg.png" alt="" className='md:w-[50%]'/>
      <img src="DMI-Finance.jpg" alt="" className='md:w-[50%]'/>
      <img src="punjab-lg.png" alt="" className='md:w-[50%]'/>
      <img src="arka.png" alt="" className='md:w-[50%]'/>
      <img src="idfc-lg.png" alt="" className='md:w-[50%]'/>
      <img src="Payme_1.png" alt="" className='md:w-[50%]'/>
    </motion.ul>
   </div>

    {/* ---------------------------------------------------FAQS------------------------------------------------------- */}

<section className=" text-black pt-20 pb-5 min-h-screen">
  <div className="container flex flex-col justify-center p-4 mx-auto md:p-8">
    <h2 className="mb-12 text-4xl font-bold leadi text-center sm:text-5xl">Frequently Asked Questions</h2>
    <div className="flex flex-col divide-y sm:px-8 lg:px-20 xl:px-32 divide-yellow-600">
      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">What is a business loan?</summary>
        <div className="px-4 pb-4 text-justify">
          <p>At Open Capital, we understand that every business is different and has different financial needs. That's why we offer Business Loans that are designed to be flexible and customisable, so you can get the quick funding required to grow your business. Whether you're new to business, experiencing a slowdown, or need funds for any other purpose, our Business Loans can help you get the money when you need it the most.</p>
        </div>
      </details>
     
      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">Who can get business loans?</summary>
        <div className="px-4 pb-4 text-justify">
          <p>We offer business loans to sole proprietorships.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">Can I get a business loan without collateral?</summary>
        <div className="px-4 pb-4">
          <p>Yes! You can get a Business Loan without any collateral or security.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">Am I eligible for a business loan?</summary>
        <div className="px-4 pb-4">
          <p>You are eligible for a Business Loan if you fall under the category of sole proprietorship. However, the loan approval depends on the proper submission of documents, the basis of your financial history and our internal credit policy.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">How long does it take for a business loan to be disbursed?</summary>
        <div className="px-4 pb-4">
          <p>The business loan is disbursed within 48 hours from the time of loan approval.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">How much EMI do I need to pay?</summary>
        <div className="px-4 pb-4">
          <p>Your EMI depends on the loan amount and the tenure you selected for repayment.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">What is the maximum amount I can take through a business loan?</summary>
        <div className="px-4 pb-4">
          <p>You can currently take a business loan for up to INR 30 Lakhs.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">How long can I take to repay the loan?</summary>
        <div className="px-4 pb-4">
          <p>You can take up to 60 months to repay your business loan.</p>
        </div>
      </details>

      <details>
        <summary className="py-3 outline-none cursor-pointer text-lg md:text-2xl font-semibold focus:text-yellow-500">What are the documents required for a business loan?</summary>
        <div className="px-4 text-justify">
          <p>The documents required for Sole Proprietorship are listed below.<br/>Sole Proprietorship
            <ul className='list-disc text-justify'>
              <li>PAN Card</li>
              <li>Aadhaar Card</li>
              <li>Any 1 of the following business documents
                <ul className='list-disc text-sm'>
                  <li className='md:grid md:grid-cols-3 md:grid-rows-3 gap-6'>
                  <li className="text-left">
                  <li>Udyog Aadhaar</li>
                  <li>Shops and establishment certificate</li>
                  <li>Food License</li>
                  <li>Regional state registration certificate</li>
                  <li>IEC (Import exporter code) issued by the office of DGFT</li>
                  </li>

                  <li className="text-left">
                  <li>MSME Certificate</li>
                  <li>Trade License</li>
                  <li>GST Certificate</li>
                  <li>Municipal corporation department certificate or License</li>
                  <li>Registration document issued by sales/service tax authority</li>
                  </li>

                  <li className="text-left">
                  <li>Gumasta License</li>
                  <li>Labour License</li>
                  <li>Registration Proof</li>
                  <li>Sales and Income Tax returns</li>
                  </li>

                  </li>
                </ul>
              </li>
            </ul>
          </p>
        </div>
      </details>

    </div>
  </div>
</section>


          
    </>
  )
}

export default BusinessLoans
