import React, { useEffect, useState, useRef } from "react";
import { withStyles } from '@material-ui/core/styles';
import { useStyles } from "./styles";
import { generalStyles } from "../general/general";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import {
  Container, Grid, Typography, Button, Card, CardContent, CardMedia, Avatar, Chip, Divider, Box, FormControl, Select,
  MenuItem, InputBase, useMediaQuery
} from "@material-ui/core";
import {
  hireProffBgImg, ourClientBG, client1, client2, client3, client4, client5,
  mainBGLeft, rightBG1, rightBG2, hakimKhan, amazonLogo, dropcamLogo, logitechLogo, spotifyLogo,
  faqBG, angularLogo, dotnetLogo, figmaLogo, iosLogo, nodeLogo, pythonLogo, androidLogo, javaLogo, CentaurLogo, VarsityLogo, saffaLogo, rvYouLogo, rockMobileLogo, leadUpLogo,
  salmanKhan, usmanPiracha, zainShahid, faisalAleem, daudNasir, abdullahAkhter, bgRightUsman, mainSlide1,
  // Icons
  AI, feedback, html, lineChart, monitor, pixel, responsiveDesign, setting,whatsapp
} from "../../../assets/images/images";
import FAQ from './../general/faq';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Lottie from 'react-lottie';
import { AnimatedIcon } from "../../../components";
import { withRouter } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import ClientFeedback from './clientFeedbackCarousal';
import Portfolio from './portfolio';
import Team from "./team";
import Marquee from "react-fast-marquee";
import { Fade, Reveal, Bounce } from 'react-reveal';
import Pulse from 'react-reveal/Pulse';
import { Helmet } from "react-helmet";

const data = [
  { icon: html, title: 'Web Development' },
  { icon: responsiveDesign, title: 'App Developer' },
  { icon: setting, title: 'Quality Assurance' },
  { icon: AI, title: 'AI Engineer' },
  { icon: feedback, title: 'Digital Marketer' },
  { icon: monitor, title: 'UI/UX Designer' },
  { icon: pixel, title: 'Graphic Designer' },
  { icon: lineChart, title: 'Business Analyst' }
]
const headings = [
  'Video Animators',
  'Social Media Marketing Experts',
  'SEO Experts',
  'PPC/Media Buying Experts',
  'Copywriting/Content Writers',
  'QA Engineers',
  'UI/UX Engineers',
  'Graphic Designer',
  'Java Developers',
  'PHP Developers',
  'JavaScript Developer',
  'Node.js Developers',
  'Angular Developers',
  'Android Developers',
  'iOS Developers',
];
const slideData = [
  {
    img: zainShahid,
    name: "Salman Khan",
    position: "Java Developer",
    color: '#ce8d69',
    bg: rightBG1
  },
  {
    img: daudNasir,
    name: "Usman Piracha",
    position: "App Developer",
    color: '#1A8FE3',
    bg: bgRightUsman
  },
  {
    img: usmanPiracha,
    name: "Bushra BB",
    position: "Digital Marketer",
    color: '#3b9ee7',
  },
  {
    img: abdullahAkhter,
    name: "Bushra BB",
    position: "Digital Marketer",
    color: '#3b9ee7',
  },
  {
    img: salmanKhan,
    name: "Bushra BB",
    position: "Digital Marketer",
    color: '#3b9ee7',
  },
  {
    img: faisalAleem,
    name: "Bushra BB",
    position: "Digital Marketer",
    color: '#3b9ee7',
  },
];

const StyledSelect = withStyles({
  icon: {
    marginRight: "20px",
    color: "#1A8FE3",
  }
})(Select);

const logos = [
  { img: angularLogo, name: 'amazon' },
  { img: dotnetLogo, name: 'dropcam' },
  { img: figmaLogo, name: 'logitech' },
  { img: nodeLogo, name: 'spotify' },
  { img: pythonLogo, name: 'spotify' },
  { img: iosLogo, name: 'spotify' },
  { img: androidLogo, name: 'spotify' },
  { img: javaLogo, name: 'logitech' },
];

const slugData = {
  "6482d5fa8cb990e9bb3889b8": "java-developers",
  "6482d5fa8cb990e9bb3889ba": "php-laravel-developers",
  "6482d5fa8cb990e9bb3889bc": "reactjs-vuejs-developers",
  "6482d5fa8cb990e9bb3889be": "nodejs-developers",
  "6482d5fa8cb990e9bb3889c0": "angular-developers",
  "6482d5fa8cb990e9bb3889c2": "android-developers",
  "6482d5fa8cb990e9bb3889c4": "ios-developers",
  "6482d5fa8cb990e9bb3889cc": "qa-engineer",
  "6482f3fa9ca340906a8e98ca": "game-engineer",
  "6482d5fa8cb990e9bb3889c6": "ui-ux-engineer",
  "6482d5fa8cb990e9bb3889c8": "graphic-designer",
  "6482d5fa8cb990e9bb3889ca": "video-animators",
  "6482d5fa8cb990e9bb3889ce": "social-media-marketing-experts",
  "6482d5fa8cb990e9bb3889d0": "seo-experts",
  "6482d5fa8cb990e9bb3889d2": "ppc-media-buying-experts",
  "6482d5fa8cb990e9bb3889d4": "copywriting-content-writers"
}
function Home(props) {
  const classes = useStyles();
  const generalClasses = generalStyles();

  const [hoveredItemIndex, setHoveredItemIndex] = useState(-1);
  const [dropdownValue, setDropdownValue] = React.useState(" ");
  const [open, setOpen] = useState(false);

  const [hover, setHover] = useState(false);
  const [delayedHover, setDelayedHover] = useState(false);

  const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('1199'));
  const isXSScreen = useMediaQuery('(max-width:767px)');

  const [logoToShow, setLogoToShow] = useState([0, 1, 2, 3]);
  const [chunkSize, setChunkSize] = useState(4);

  useEffect(() => {
    if (isXSScreen) {
      setLogoToShow([0, 1, 2]);
      setChunkSize(3)
    } else {
      setLogoToShow([0, 1, 2, 3]);
      setChunkSize(4);
    }
  }, [isXSScreen]);

  // useEffect(() => {
  //   let interval = null;
  //   let startIndex = 0;
  //   // let chunkSize = 3;

  //   const rotateLogos = () => {
  //     setLogoToShow((prev) => {
  //       const endIndex = startIndex + chunkSize;
  //       const newIndices = [];

  //       for (let i = startIndex; i < endIndex; i++) {
  //         if (i >= logos.length) {
  //           newIndices.push(i - logos.length);
  //         } else {
  //           newIndices.push(i);
  //         }
  //       }

  //       startIndex += chunkSize;
  //       if (startIndex >= logos.length) {
  //         startIndex = 0;
  //       }

  //       return newIndices;
  //     });
  //   };

  //   if (!hover) {
  //     interval = setInterval(rotateLogos, 4000);
  //   }

  //   return () => clearInterval(interval);
  // }, [hover]);

  useEffect(() => { //to delay the fade effect when hover->false
    let hoverDelayTimer;
    if (hover) {
      setDelayedHover(true);
    } else {
      hoverDelayTimer = setTimeout(() => {
        setDelayedHover(false);
      }, 700);
    }

    return () => {
      clearTimeout(hoverDelayTimer);
    };
  }, [hover]);

  useEffect(() => { // Change the 4 logos after every 6 sec & when hover stops the effect
    let interval = null;
    if (!hover) {
      if (isXSScreen) {
        interval = setInterval(() => {
          setLogoToShow((prev) =>
            prev.map((val) => (val + 3 >= logos.length ? val - 3 : val + 3))
          );
        }, 4000);
      } else {
        interval = setInterval(() => {
          setLogoToShow((prev) =>
            prev.map((val) => (val + 4 >= logos.length ? val - 4 : val + 4))
          );
        }, 4000); // change logos every 6 seconds
      }
    } else if (hover && interval) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [hover]);

  const handleChange = (event) => {
    setDropdownValue(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const [btnHover, setBtnHover] = useState(false);
  const [btnHoverIndex, setBtnHoverIndex] = useState(-1);

  const handleHireNow = (index) => {
    // setBtnHoverIndex(index);
    if (isXSScreen) {
      setHoveredItemIndex(index);
      setBtnHover(true);
    }
    // props.history.push('/contact-us');
  }

  useEffect(() => {
    function handleClickOutside(event) {
      setBtnHover(false);
      setBtnHoverIndex(-1);
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => { // close the dropdown when when page scroll, if we don't do this then dropdown menu sticks to page 
    const closeDropdownOnScroll = () => {
      handleClose();
    };

    window.addEventListener('scroll', closeDropdownOnScroll);
    return () => {
      window.removeEventListener('scroll', closeDropdownOnScroll);
    };
  }, []);

  const handleMouseEnter = (index) => {
    setHoveredItemIndex(index);
  };

  const handleFindPro = () => {
    if (dropdownValue && dropdownValue != " ") {
      console.log("drop", dropdownValue, slugData[dropdownValue]);
      props.history.push({ pathname: `/hiring/${slugData[dropdownValue]}`, state: { id: dropdownValue } });
      // props.history.push(`/hiring/${dropdownValue}`);
    }
  }

  const handleMouseLeave = () => {
    setHoveredItemIndex(-1);
  };

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    draggable: false,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    arrows: false,
    pauseOnHover: true,
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  return (
    <section>
     
      <Helmet>
        <title>Mobilos.us - Hire Talent - Skilled developers - Best Services</title>
        <meta name="description" content="Now hire dedicated web and mobile developers, UI/UX designer, Marketers, QA engineers and games developers with Mobilos.us, the top hiring platform!" />
        <meta name="keywords" content="Mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers" />
      </Helmet>
      <div className="main-section-height"></div>
      {/* Section-1 */}
      <section>
        <div className="main-bg-padding">
          <img className="bg-img-main-left" src={mainBGLeft} alt="bg-left" />
          <Box sx={{ display: { xs: 'none', sm: 'none', md: 'none', lg: 'block' } }}>
            <img className="bg-img-main-right2" src={rightBG2} alt="bg-right" />
          </Box>
          <Container>
            <Grid className="contaier-wraper" container spacing={isSmallScreen ? 2 : 10} >
              <Grid item xs={12} sm={12} md={6} lg={6} style={{ alignSelf: 'center' }} >
                <div className="home-main-left">
                  <Fade left>
                    <Typography component='h2'>Utilize our Talent Pool for Hiring<span>.</span></Typography>
                  </Fade>
                  <Fade left>
                    <Typography component='p'>
                      Mobilos.us offers a vast platform for assessing and recruiting skilled professionals,
                      including software developers, designers, and quality assurance engineers,
                      who align with your time zone and preferred work arrangement.
                    </Typography>
                  </Fade>
                  <Fade left>
                    <Box className={classes.boxStyle}>
                      <FormControl className={classes.formControlWidth}>
                        <StyledSelect
                          open={open}
                          onOpen={handleOpen}
                          onClose={handleClose}
                          value={dropdownValue}
                          onChange={handleChange}
                          input={<InputBase classes={classes} />}
                          MenuProps={{ disableScrollLock: true }}
                        >
                          <MenuItem value=" " disabled>
                            Select a Category or View all
                          </MenuItem>
                          {
                            (props?.allTechnologyData?.data || []).map((technology) =>
                              <MenuItem value={technology._id}>{technology.name}</MenuItem>
                            )
                          }
                        </StyledSelect>
                      </FormControl>
                      <Button className={classes.drpdwnBtn} onClick={handleFindPro} >Find a pro</Button>
                    </Box>
                  </Fade>
                  <Grid container className={classes.logosContainer}
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                  >
                    {logoToShow.map((logoIndex) => (
                      <Grid item key={logoIndex} className="cursor-pointer" >
                        <img className={`${delayedHover ? '' : classes.logo} `}
                          src={logos[logoIndex].img} alt={`logo${logoIndex + 1}`} />
                      </Grid>
                    ))}
                  </Grid>
                </div>
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} >
                <div className="home-main-right" style={{ backgroundImage: `url(${mainBGLeft})` }}>
                  <div className="home-main-img-outer">
                    <div className="main-homethumbnail">
                      <div className="positionRelative">
                        {/* <Fade right> */}
                        <Slider {...settings} className="slick-slider-main">
                          {slideData.map((slide, index) => (
                            <div key={index}>
                              <img src={slide.img} className="object-fit img-responsive main-homethumbnail-image" />
                              {/* <div className="img-tooltip-box-outer">
                                <div className="tooltip-wrapper">
                                  <Typography component="p">{slide.name}</Typography>
                                  <Typography component="h3" style={{ color: slide.color }}>{slide.position}</Typography>
                                </div>
                              </div> */}
                            </div>
                          ))}
                        </Slider>
                        {/* </Fade> */}
                      </div>
                    </div>
                    {/* <div className="main-homethumbnail-bg" style={{ backgroundImage: `url(${rightBG1})` }}></div> */}
                  </div>
                </div>
              </Grid>
            </Grid>
          </Container>
        </div>
      </section >
      {/* End */}

      {/* Section-2 Hire Profecssional */}
      <section>
        <div className="hire-bg-padding" style={{ backgroundImage: `url(${hireProffBgImg})` }} >
          <Container>
            <Pulse>
              <Grid container spacing={3} justify="center">
                <Grid item xs={12} sm={12} md={8}>
                  <div className="home-main-head text-center">
                    <Typography component='h3'>Hire the Best Resource within your Time and Budget Constraints<span>.</span></Typography>
                    <Typography component='p'>
                      Gain access to our exceptional pool of experienced professionals and effortlessly navigate the hiring process.
                      Whether you are looking to hire technical or non-technical resources, we have just the right fit for you!
                    </Typography>
                  </div>
                </Grid>
              </Grid>
            </Pulse>
            <Grid container spacing={isXSScreen ? 1 : 3}>
              {
                (data || []).map((item, index) => (
                  <Grid item xs={6} sm={6} md={4} lg={3} key={index} >
                    <Fade left>
                      <div
                        className={`hire-proff-now-box cursor-pointer ${(btnHover && hoveredItemIndex == index) ? 'btn-hover-gradi' : ''}`}
                        onMouseEnter={() => handleMouseEnter(index)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => handleHireNow(index)}
                      >
                        <div className="hire-icon hire-icon-disc">
                          <AnimatedIcon icon={item.icon} height={isXSScreen ? 26 : 47} width={isXSScreen ? 26 : 47} />
                        </div>
                        <div>
                          {hoveredItemIndex === index ?
                            <Button className="hire-button" onClick={() => { handleHireNow(index); props.history.push('/contact-us'); }}>Hire Now</Button>
                            :
                            <Typography component='h3'>{item?.title}</Typography>
                          }
                        </div>
                      </div>
                    </Fade >
                  </Grid>
                ))
              }
            </Grid>
          </Container>
        </div>
      </section>
      {/* End */}

      {/* Section-3 Portfolio */}
      <section>
        <div className="hire-bg-padding" >
          <Portfolio />
        </div>
      </section>
      {/* End */}

      {/* Section-4 Number Data Slide */}
      <section>
        <div className="data-box-outer">
          {/* <Marquee behavior="scroll" direction="right" scrollamount="7"> */}
          <Marquee speed={40}>
            {headings.map((heading, index) => (
              <span key={index} className="data-number-box-text data-number-box data-number-box-count">{heading}</span>
            ))}
          </Marquee>
        </div>
      </section>



      {/* End */}

      {/* Section-5 Our Client */}
      <section>
        <div className="bran-box-outer" style={{ backgroundImage: `url(${ourClientBG})` }} >
          <Container className="client-padding-0">
            <Grid container spacing={isSmallScreen ? 0 : 3}>
              <Grid item xs={12}>
                <div>
                  <Box display={{ xs: 'none', sm: 'none', md: 'block', lg: 'block' }}>
                    <Marquee speed={30} >
                      <div className="brand-content-box">
                        <img src={rvYouLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={leadUpLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={saffaLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={rockMobileLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={VarsityLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={CentaurLogo} />
                      </div>
                    </Marquee>
                  </Box>
                  <Box display={{ xs: 'block', sm: 'block', md: 'none', lg: 'none' }}>
                    <div className="mobile-brand-box">
                      <div className="brand-content-box">
                        <img src={rvYouLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={leadUpLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={saffaLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={rockMobileLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={VarsityLogo} />
                      </div>
                      <div className="brand-content-box">
                        <img src={CentaurLogo} />
                      </div>
                    </div>
                  </Box>
                </div>
                {/* <div className="wrapper left">
                  <div className="content-move-box">
                    <div className="brand-content-box">
                      <img src={client1}></img>
                    </div>
                    <div className="brand-content-box">
                      <img src={client2}></img>
                    </div>
                    <div className="brand-content-box">
                      <img src={client3}></img>
                    </div>
                    <div className="brand-content-box">
                      <img src={client4}></img>
                    </div>
                    <div className="brand-content-box">
                      <img src={client5}></img>
                    </div>
                  </div>
                </div> */}
              </Grid>
            </Grid>
          </Container>
        </div>
        <div className="client-feedback-box">
          <ClientFeedback />
        </div>
      </section>
      {/* End */}

      {/* Section-6 Professional Team */}
      <section>
        <div className="hire-bg-padding" >
          <Team />
        </div>
      </section>
      {/* End */}

      {/* Section-7 FAQ */}
      <section className="faq-pad-mbl" style={{ backgroundImage: `url(${faqBG})` }}>
        <div className="faq-bg-padding" >
          <FAQ />
        </div>
      </section>
      {/* End */}

    </section >

  );

}

//what is needed at start
const mapStateToProps = ({ generalReducer }) => {
  const { departmentsData, allTechnologyData } = generalReducer;
  return { departmentsData, allTechnologyData };
};
//which actions our function can dispatch
const mapDispatchToProps = (dispatch) => {
  return {
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(withRouter(Home));
