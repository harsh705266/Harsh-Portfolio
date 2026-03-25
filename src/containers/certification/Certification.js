import React, {useContext} from "react";
import "./Certification.scss";
import {certificationSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import codingPerson from "../../assets/lottie/codingPerson.json";

export default function Certification() {
  const {isDark} = useContext(StyleContext);
  if (!certificationSection.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="certs">
        <div className="certification-main-div">
          <div className="certification-header">
            <h1
              className={
                isDark
                  ? "dark-mode heading certification-heading"
                  : "heading certification-heading"
              }
            >
              {certificationSection.title}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle certification-subtitle"
                  : "subTitle certification-subtitle"
              }
            >
              {certificationSection.subtitle}
            </p>
          </div>
          <div className="certification-content-div">
            <div className="certification-image-div">
              <DisplayLottie animationData={codingPerson} />
            </div>
            <div className="certification-text-div">
              <ul className="certification-list">
                {certificationSection.certifications.map((cert, i) => {
                  const isObject = typeof cert === "object";
                  const title = isObject ? cert.title : cert;
                  const link = isObject ? cert.link : null;

                  return (
                    <li key={i} className="certification-list-item">
                      <div className="certification-list-item-icon">
                        <i className="fas fa-certificate"></i>
                      </div>
                      <div
                        className={
                          isDark
                            ? "dark-mode certification-list-item-text"
                            : "certification-list-item-text"
                        }
                      >
                        {link ? (
                          <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="certification-link"
                          >
                            {title} <i className="fas fa-external-link-alt" style={{fontSize: "14px", marginLeft: "5px"}}></i>
                          </a>
                        ) : (
                          title
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
