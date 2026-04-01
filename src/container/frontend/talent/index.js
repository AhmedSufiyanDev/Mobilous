import React, { useEffect, useState } from "react";
import { useStyles } from "./styles";
import { generalStyles } from "../general/general";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/talent.scss";
import { Box, Container, Grid, FormControl, TextField, Button, Card, Chip, List, ListItem, ListItemAvatar, Typography } from "@material-ui/core";
import {
  bgTalent,
  hakimKhanTalent,
  // Icons
  message, phone, translation, way
} from "../../../assets/images/images";
import FAQ from './../general/faq';
import { AnimatedIcon } from "../../../components";

function Talent(props) {
  const classes = useStyles();
  const generalClasses = generalStyles();

  const [data,] = useState(props.location.data);

  useEffect(() => {
    if(!props.location.data)
    window.location.pathname = '/';
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  return (
    <section>
      <div className="main-section-height"></div>

      {/* Section-1 Keep In Touch With Us */}
      <section>
        <div className="talent-bg-padding">
          <div className="bg-banner-padding">
            <div className={`talent-banner d-flex align-items-center`} style={{ backgroundImage: `url(${bgTalent})` }}>
              <Container>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12} lg={9}>
                    <div className="talent-padding-bottom">
                      <Box className={classes.flexBox}>
                        <div className="talent-mr-right news-mr-rightbig-mob">
                          <img loading="lazy" className="talent-banner-img" src={data[0]?.image}></img>
                        </div>
                        <div className="banner-content-main">
                          <div>
                            <Typography
                              component="h3"
                              variant="body2"
                              className="talent-banner-h3"
                              title=""
                            >
                              {data[0]?.name}
                            </Typography>
                          </div>
                          <div>
                            <Typography
                              component="p"
                              variant="body2"
                              className="talent-banner-p"
                            >
                              {data[0]?.job_title}
                            </Typography>
                          </div>
                          <div className="talent-banner-reviews">
                            <ul>
                              <li>
                                <span className="star-icon">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="23" height="22" viewBox="0 0 23 22" fill="none">
                                    <path d="M17.8168 21.1594L11.0048 16.1528L4.19284 21.1594L6.80835 13.0739L0 8.09923H8.40576L11.0048 0L13.6039 8.09923H22.0088L15.2013 13.0739L17.8168 21.1594Z" fill="#EBAF00" />
                                  </svg>
                                </span>
                                <span className="banner-views-span">{data[0]?.rating}</span>
                                <span className="banner-reviews-span">(2 Reviews)</span>
                              </li>
                              <li>
                                <span className="address-icon"><AnimatedIcon icon={way} height={23} width={23} /></span>
                                <span className="banner-address-span">
                                  {data[0]?.location}
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </Box>
                    </div>
                  </Grid>
                  <Grid className="d-flex align-items-center" item xs={12} sm={12} lg={3}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={12} md={6} lg={6}>
                        <Button className={classes.bannerBtn}>Invite</Button>
                      </Grid>
                      <Grid item xs={12} sm={12} md={6} lg={6}>
                        <Button className={classes.bannerBtn}>Message</Button>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Container>
            </div>
          </div>
        </div>
      </section>
      {/* End */}

      {/* Section-2 About Talent */}
      <Container>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={12} lg={8}>
            <div className="talent-education">
              <div className={`about-talent ${data[0]?.education.length > 0 && 'about-talent-border-bottom'}`}>
                <h4>About Talent</h4>
                <p>
                  {data[0]?.description}
                </p>
              </div>
              { data[0]?.education.length > 0 &&
                <div className="education">
                  <h4>Education</h4>
                  {
                    data[0]?.education.map((education) => 
                      <div className="education-box">
                        <div className="pt-line">
                          <span className="title-text-in"></span>
                        </div>
                        <Chip label={education.from_year+'-'+education.to_year} className="edu-year-chip" />
                        <h5>{education.title} </h5>
                        <h6>{education.school}</h6>
                        <p>{education.description}</p>
                      </div>
                    )
                  }
                </div>
              }
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={12} lg={4}>
            <div className="my-skills-outer">
              <div className="my-skills-one">
                <h5>My Skills</h5>
                <div>
                  <div className="d-flex justify-content-between key-value-outer">
                    <div className="key">
                      <span><AnimatedIcon icon={way} height={23} width={23} /></span>
                      <div>
                        <p>Location</p>
                      </div>
                    </div>
                    <span className="value">{data[0]?.location}</span>
                  </div>
                  <div className="d-flex justify-content-between key-value-outer">
                    <div className="key">
                      <span><AnimatedIcon icon={translation} height={23} width={23} /></span>
                      <div>
                        <p>English Level</p>
                      </div>
                    </div>
                    <span className="value">{data[0]?.english_level}</span>
                  </div>
                  <div className="d-flex justify-content-between key-value-outer">
                    <div className="key">
                      <span><AnimatedIcon icon={message} height={23} width={23} /></span>
                      <div>
                        <p>Email</p>
                      </div>
                    </div>
                    <span className="value">{data[0]?.email}</span>
                  </div>
                  <div className="d-flex justify-content-between key-value-outer">
                    <div className="key">
                      <span><AnimatedIcon icon={phone} height={23} width={23} /></span>
                      <div>
                        <p>Phone</p>
                      </div>
                    </div>
                    <span className="value">{data[0]?.mobile_no}</span>
                  </div>
                </div>
              </div>
              <div className="my-skills-two">
                <h5>My Skills</h5>
                <div className="my-skill-chip-outer">
                  {
                    data[0]?.skills.split(',').map((skill) => 
                        <Chip label={skill} className="skill-chip" />
                    )
                  }
                </div>
              </div>
            </div>
          </Grid>
        </Grid>
      </Container>
      {/* End */}

    </section>
  );
}

//what is needed at start
const mapStateToProps = ({ }) => {
};
//which actions our function can dispatch
const mapDispatchToProps = (dispatch) => {
  return {
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Talent);
