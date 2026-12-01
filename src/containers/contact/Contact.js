import React, {useContext, useState} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {illustration, contactInfo} from "../../portfolio";
import {Fade} from "react-reveal";
import email from "../../assets/lottie/email";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  const [formData, setFormData] = useState({
    name: "",
    senderEmail: "",
    message: "",
    honeypot: ""
  });
  const [status, setStatus] = useState({type: "", text: ""});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => {
    const {name, value} = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (formData.honeypot) {
      return;
    }
    setSubmitting(true);
    setStatus({type: "", text: ""});

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${contactInfo.email_address}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.senderEmail,
            message: formData.message,
            _subject: `Portfolio Inquiry from ${formData.name}`,
            _template: "table"
          })
        }
      );

      if (response.ok) {
        setStatus({
          type: "success",
          text: "Message sent! I will receive it in my Gmail and reply soon."
        });
        setFormData({name: "", senderEmail: "", message: "", honeypot: ""});
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: `Could not send automatically. Please email me directly at ${contactInfo.email_address}.`
      });
    } finally {
      setSubmitting(false);
    }
  };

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
              className={
                isDark ? "contact-form contact-form-dark" : "contact-form"
              }
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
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
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={
                    isDark ? "contact-input contact-input-dark" : "contact-input"
                  }
                />
                <input
                  type="email"
                  name="senderEmail"
                  placeholder="Your Email (e.g. name@gmail.com)"
                  value={formData.senderEmail}
                  onChange={handleChange}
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
                value={formData.message}
                onChange={handleChange}
                required
                className={
                  isDark
                    ? "contact-textarea contact-input-dark"
                    : "contact-textarea"
                }
              />
              <button
                type="submit"
                disabled={submitting}
                className="main-button contact-submit-btn"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
              {status.text && (
                <p
                  className={
                    status.type === "success"
                      ? "contact-status contact-status-success"
                      : "contact-status contact-status-error"
                  }
                >
                  {status.text}
                </p>
              )}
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
