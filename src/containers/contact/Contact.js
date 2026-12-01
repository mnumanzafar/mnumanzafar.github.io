import React, {useContext} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {illustration, contactInfo} from "../../portfolio";
import {Fade} from "react-reveal";
import email from "../../assets/lottie/email";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              {contactInfo.number && (
                <>
                  <a
                    className="contact-detail"
                    href={"tel:" + contactInfo.number}
                  >
                    {contactInfo.number}
                  </a>
                  <br />
                  <br />
                </>
              )}
              <a
                className="contact-detail-email"
                href={"mailto:" + contactInfo.email_address}
              >
                {contactInfo.email_address}
              </a>
              <br />
              <br />
              <SocialMedia />
            </div>

            <form
              action={`https://formsubmit.co/${contactInfo.email_address}`}
              method="POST"
              className={
                isDark ? "contact-form contact-form-dark" : "contact-form"
              }
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Inquiry"
              />
              <input type="hidden" name="_template" value="table" />
              <input
                type="hidden"
                name="_next"
                value="https://mnumanzafar.github.io/#contact"
              />
              <input
                type="text"
                name="_honey"
                className="contact-honeypot"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="contact-form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className={
                    isDark ? "contact-input contact-input-dark" : "contact-input"
                  }
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email (e.g. name@gmail.com)"
                  required
                  className={
                    isDark ? "contact-input contact-input-dark" : "contact-input"
                  }
                />
              </div>
              <textarea
                name="message"
                rows="4"
                placeholder="Write your message here..."
                required
                className={
                  isDark
                    ? "contact-textarea contact-input-dark"
                    : "contact-textarea"
                }
              />
              <button type="submit" className="main-button contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
          <div className="contact-image-div">
            {illustration.animated ? (
              <DisplayLottie animationData={email} />
            ) : (
              <img
                alt="Man working"
                src={require("../../assets/images/contactMailDark.svg")}
              ></img>
            )}
          </div>
        </div>
      </div>
    </Fade>
  );
}
