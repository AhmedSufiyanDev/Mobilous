import React, { useEffect, useState } from "react";
import { useStyles } from "./styles";
import { generalStyles } from "../general/general";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/contactus.scss";
import "../scss/hiring.scss";
import { Container, Grid, Typography, Button, Card, Chip, useMediaQuery } from "@material-ui/core";
import {
    bannerUI, arrowUpRightIcon, detailImage, UIUXBg, resourceBg,
    upRightArrow, one, two, three, developerBG, hireDevLeft,
    reactIcon, javaIcon, dotnetIcon, rubyRailsIcon, nodeIcon, pythonIcon, documentsGroup, userGroup, hrDepartment
} from "../../../assets/images/images";
import FAQ from '../general/faq';
import { AnimatedIcon, Loader } from "../../../components";
import CurrentlyAvailable from "./currentlyAvailable";
import { Fade, Reveal, Flip, Zoom, Rotate } from 'react-reveal';
import Jump from 'react-reveal/Jump';
import DeveloperExpertise from "./developerExpertise";
import Marquee from "react-fast-marquee";
import { Location } from './../../../environment/index';
import { Helmet } from "react-helmet";

const Details = [
    { img: one, text: 'Experienced and Qualified Professionals', description: 'On average, our UI/UX design engineers have an average of 5 years in the industry and are hired through a tough screening process, so that we offer you the best experience!' },
    { img: two, text: 'Best Match for your Project', description: 'Our senior managers handpick expert designers who are the best fit for your specific project to make the hiring process easy for you.' },
    { img: three, text: 'Start within 24 Hours', description: 'We are confident about our talent, quality and accuracy of work. We offer a great deal to begin your project with a free consultation. Reach us now to start a project within 24 hours.' },
]
const designingIds = ['6482d5fa8cb990e9bb3889c6', '6482d5fa8cb990e9bb3889c8', '6482d5fa8cb990e9bb3889ca']

const resourceMobilos = [
    { img: hrDepartment, heading: "Requirement Sharing", text: "We’ll schedule a short call to understand the skills and experience that you require!" },
    { img: userGroup, heading: "Shortlisting", text: "Based on your requirements and the availability of resources within our talent pool, we’ll shortlist a few profiles for you!" },
    { img: documentsGroup, heading: "Interviews & Selection", text: "Schedule interviews and select the best candidate for your project within a few days!" },
]

const seo = {
    "6482d5fa8cb990e9bb3889b8": { // Java Developers
        title: "Hire Java Developers - Java Developers online",
        description: "mobilos.us allows to all industries to hire Java developers with technical expertise and industrial experience Hire Java Developers on one click.",
        keywords: "Hire Java Developers, Java Developers online, Mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/ UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889ba": { // PHP/Laravel Developers
        title: "Hire most professional PHP Developers Team – Mobilos US",
        description: "Mobilos.us Offering to hire PHP developers to implement secure &amp; powerful server sides Go directory of dedicated PHP developers and hire the best one for you!",
        keywords: "Mobilos.us Offering to hire PHP developers to implement secure &amp; powerful server sides Go directory of dedicated PHP developers and hire the best one for you!"
    },
    "6482d5fa8cb990e9bb3889bc": { // React.js/Vue.js Developers
        title: "Hire React.js/Vue.js Developers - Mobilos US",
        description: "fast-growing increase in development utilizing JavaScript, hire developers for your specialized projects. Our developers are experienced in React.js and Vue.js",
        keywords: "React.js/Vue.js Developers, Hire React.js/Vue.js Developers Team online, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889be": { // Node.js Developers
        title: "Hire Node.Js Developers - Top Node.Js Developers online",
        description: "Mobilos.us Offer the most reliable and complete Node.js solutions Our competent Node.js developers ensure that your apps are fast, scalable and secure hire now",
        keywords: "Hire Node.Js Developers, Top Node.Js Developers online, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889c0": { // Angular Developers
        title: "Angular Developers for Hire online - Mobilos US",
        description: "Browse through our list of talented Angular developers and choose the best fit. Mobilos.US offer best Angular Developers",
        keywords: "Angular Developers for Hire online, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889c2": { // Android Developers
        title: "Hire Android Developers for online - Android Developers Team",
        description: "Looking for dependable &amp; experienced android developers for hire Mobilos have android developers for hire at affordable prices",
        keywords: "Hire Android Developers for online, Android Developers Team, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889c4": { // iOS Developers
        title: "iOS app Developers for Hire - iOS Developers services online",
        description: "Hire iOS app developers on one click, they are experienced in working with worldwide clients, fulfilling all their needs and delivering competitive solutions",
        keywords: "iOS app Developers for Hire, iOS Developers services online, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889c6": { // UI/UX Professionals
        title: "Hire UI/UX Engineers for online - top class UI/UX designer",
        description: "We have experienced team of UI/UX designers who can help you create modern and professional-looking designs to increase your website’s engagement and traffic",
        keywords: "Hire UI/UX Engineers for online, top class UI/UX designer, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889c8": { // Graphic Designers
        title: "Hire our Talented Graphic Designers - top Graphic designers",
        description: "Hire a top class Graphic Designer from mobilos.us to have good website graphics and improve your brand identity Hire your Graphic Designers",
        keywords: "Hire our Talented Graphic Designers, top Graphic designers, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889ca": { // Video Animators
        title: "Hire our Talented Video Animators - Video Editor",
        description: "Discover the best video animators who will make your video content stand out among competitors. Hire Video Animators/ Video Editor with mobilos us",
        keywords: "Hire our Talented Video Animators, Video Editor, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889cc": { // QA Engineer
        title: "Hire QA Engineers - mobilos.us software testing company",
        description: "mobilos.us is a top notch software testing company, Hire QA Engineers to deliver high quality, scalable and reliable QA testing services",
        keywords: "Hire QA Engineers, mobilos us software testing company, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889ce": { // Social Media Marketing Experts
        title: "Social Media Marketing Experts Available - Hire SMM Expert",
        description: "Hire a Social Media Marketing expert from mobilos us to create a strong social media presence contact us to Hire SMM Experts online",
        keywords: "Social Media Marketing Experts Available, Hire SMM Expert, mobilos us, freelancing, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889d0": { // SEO Experts
        title: "Hire top SEO experts - SEO Experts Available",
        description: "Avail top notch SEO services to rank higher in SERPs and let your business achieve new heights hire Search engine optimization experts",
        keywords: "Hire top SEO experts, SEO Experts Available, mobilos us, freelancing, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889d2": { // PPC/Media Buying Experts
        title: "Hire PPC Experts - PPC Experts Available",
        description: "Hire PPC Experts/ Media Buying Expert &amp; Google Ads who understand the nuances of search engine marketing and the various advertising platforms available",
        keywords: "Hire PPC Experts, PPC Experts Available, mobilos us, freelancing, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482d5fa8cb990e9bb3889d4": { // Copywriting/Content Writers
        title: "Competent Content Writers - Content Writers services",
        description: "Our well-qualified and experienced content writers can assist you in creating a wide range of written materials required for internal or external promotions!",
        keywords: "Competent Content Writers, Content Writers services, mobilos us, freelancing, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    },
    "6482f3fa9ca340906a8e98ca": { // Mobile Games Development
        title: "Hire top Game Developers online 2023 - mobilos.us",
        description: "Our highly skilled Unity games developers can create immersive and engaging gaming experiences for mobile game enthusiasts. Hire game Developers now!",
        keywords: "Hire top Game Developers online 2023, mobilos us, Hire Talent, Skilled developers, Best Services, hire dedicated web and mobile developers, UI/UX engineers, the top hiring platform, QA engineers and games developers,"
    }
}

function Hiring(props) {
    //   const classes = useStyles();
    const generalClasses = generalStyles();
    const isXSScreen = useMediaQuery('(max-width:767px)');
    const [technologyData, setTechnologyData] = useState([]);
    // const url = props?.location?.state.split("/");
    // const id = url[url?.length - 1];
    const id = props?.location?.state?.id || '';
    console.log(id);
    useEffect(() => {
        fetchTechById();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, [props?.location?.pathname]);

    useEffect(() => {
        if (props?.techData && props?.techData?.data.length) {
            setTechnologyData(props?.techData?.data[0]);
        }
    }, [props?.techData?.data]);

    const fetchTechById = () => {
        props.getTechnologyByIdStart(id);
    }

    console.log('technologyData ', seo[id]);
    return (
        <>
            {
                props?.loading ? <Loader />
                    :
                    <section>
                        <Helmet>
                            <title>{seo[id]?.title}</title>
                            <meta name="description" content={seo[id]?.description} />
                            <meta name="keywords" content={seo[id]?.keywords} />
                        </Helmet>
                        <div className="main-section-height"></div>

                        <section>
                            <div className="banner-top-padd-hiring">
                                <div className="bg-banner-padding">
                                    <div className={`contact-us-banner-detail positionRelative d-flex align-items-center`} style={{ backgroundImage: `url(${technologyData?.banner})` }} >
                                        <span className='contact-us-banner-overlay'></span>
                                        <Container>
                                            <Grid container justify="center" >
                                                <Grid item xs={12} sm={12} md={8} lg={8} >
                                                    <div className="banner-content-detail">
                                                        <h2>{technologyData?.heading1}</h2>
                                                        {/* <p>With a modern UI/UX design, give your website visitors a visually appealing and immersive experience!</p> */}
                                                        <p>{technologyData?.para1}</p>
                                                    </div>
                                                </Grid>
                                            </Grid>
                                        </Container>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="ui-main-padding">
                            <CurrentlyAvailable id={id} technologyData={technologyData} loading={props.loading} />
                        </section>
                        {/* End */}

                        {/* Developers Expertise */}
                        {
                            (!designingIds.includes(id)) &&
                            <section className="dev-sec-outer">
                                <div className="dev-bg-img" style={{ backgroundImage: `url("${developerBG}")` }}>
                                    <DeveloperExpertise technologyData={technologyData} />
                                </div>
                            </section>
                        }
                        {/* End */}
                        {
                            (designingIds.includes(id)) ?
                                <section className="website-retain-top" style={{ backgroundImage: `url("${UIUXBg}")` }}>
                                    <Container>
                                        <Grid container spacing={isXSScreen ? 1 : 5}>
                                            <Grid item xs={12} sm={12} md={6} style={{ alignSelf: 'center' }} >
                                                <Fade left>
                                                    <div className="detail-main-head-section text-center">
                                                        {
                                                            technologyData?.heading3 ?
                                                                <>
                                                                    <Typography component='h3'>{technologyData?.heading3}<span>.</span></Typography>
                                                                    <span dangerouslySetInnerHTML={{ __html: technologyData?.para3 }} />
                                                                </>
                                                                :
                                                                <>
                                                                    <Typography component='h3'>Hire UI/UX Designer to Retain Your Website Engagement<span>.</span></Typography>
                                                                    <p>
                                                                        We understand your demand of having a highly engaged website or mobile application with users.
                                                                        We have hired a proactive team of UX/UX designers with modern plans, intuitive user interfaces and remarkable user experiences.
                                                                    </p>
                                                                </>

                                                        }
                                                    </div>
                                                </Fade>
                                            </Grid>
                                            <Grid item xs={12} sm={12} md={6} style={{ paddingBottom: 0 }} >
                                                <Fade right>
                                                    <div>
                                                        <img src={technologyData?.image3} className="img-responsive object-fit" />
                                                    </div>
                                                </Fade>
                                            </Grid>
                                        </Grid>
                                    </Container>
                                </section>
                                :
                                <>
                                    {/* Hire Dev */}
                                    <section section className="website-retain-top">
                                        <Container>
                                            <Grid container spacing={isXSScreen ? 1 : 5}>
                                                <Grid item xs={12} sm={12} md={6} >
                                                    <Fade left>
                                                        <div className="hire-dev-img-outer">
                                                            <img src={technologyData?.image3} className="img-responsive object-fit" />
                                                        </div>
                                                    </Fade>
                                                </Grid>
                                                <Grid item xs={12} sm={12} md={6} style={{ alignSelf: 'center' }} >
                                                    <Fade right>
                                                        <div className="detail-main-head-section">
                                                            {
                                                                technologyData?.heading3 ?
                                                                    <>
                                                                        <Typography component='h3'>{technologyData?.heading3}<span>.</span></Typography>
                                                                        <span dangerouslySetInnerHTML={{ __html: technologyData?.para3 }} />
                                                                    </>
                                                                    :
                                                                    <>
                                                                        <Typography component='h3'>Hire UI/UX Designer to Retain Your Website Engagement<span>.</span></Typography>
                                                                        <p>
                                                                            We understand your demand of having a highly engaged website or mobile application with users.
                                                                            We have hired a proactive team of UX/UX designers with modern plans, intuitive user interfaces and remarkable user experiences.
                                                                        </p>
                                                                    </>

                                                            }
                                                        </div>
                                                    </Fade>
                                                </Grid>
                                            </Grid>
                                        </Container>
                                    </section>

                                    {/* End */}
                                </>

                        }


                        {/* Tech Icons */}
                        {
                            (!designingIds.includes(id)) &&
                            <section className="tech-logo-sec">
                                <div className="bg-banner-padding">
                                    <Marquee speed={30} >
                                        <div className="tech-logo">
                                            <img src={reactIcon} alt="tech-logo" />
                                        </div>
                                        <div className="tech-logo">
                                            <img src={javaIcon} alt="tech-logo" />
                                        </div>
                                        <div className="tech-logo">
                                            <img src={dotnetIcon} alt="tech-logo" />
                                        </div>
                                        <div className="tech-logo">
                                            <img src={rubyRailsIcon} alt="tech-logo" />
                                        </div>
                                        <div className="tech-logo">
                                            <img src={nodeIcon} alt="tech-logo" />
                                        </div>
                                        <div className="tech-logo">
                                            <img src={pythonIcon} alt="tech-logo" />
                                        </div>
                                    </Marquee>
                                </div>
                            </section>
                        }

                        {
                            (designingIds.includes(id)) &&
                            <section className="designer-sepcf-top">
                                <Container>
                                    <Grid container spacing={isXSScreen ? 1 : 3} justify="center" className="mr-btm50">
                                        <Grid item xs={12} sm={12} md={8} lg={8} >
                                            <Fade left>
                                                <div className="detail-main-head text-center">
                                                    {/* <Typography component='h3'>Creative Designer’s Expertise<span>.</span></Typography> */}
                                                    <Typography component='h3'>{technologyData?.service_heading}<span>.</span></Typography>
                                                    <Typography component='p'>
                                                        {technologyData?.service_para}
                                                    </Typography>
                                                    {/* <Typography component='p'>
                                    Our 3-step process takes the team from inception to finished product. Mobilos ensures hiring a dedicated Rails development team within 24 hours.
                                </Typography> */}
                                                </div>
                                            </Fade>
                                        </Grid>
                                    </Grid>
                                    <Grid container spacing={isXSScreen ? 1 : 3}  >
                                        {
                                            (technologyData?.services || []).map((item, index) => (
                                                <Grid item xs={12} sm={12} md={4} key={index} className="expertise-grid-outer" >
                                                    <div className="expertise-outer-box positionRelative">
                                                        <Rotate top left>
                                                            <div className="positionRelative mrgn-btm-25">
                                                                <span className="over-text-left2"><img src={index == 0 ? one : index == 1 ? two : three} alt="img" className="over-text-img" /></span>
                                                                <h2 className="expertise-text">{item?.title}</h2>
                                                            </div>
                                                            <div className="positionRelative">
                                                                <p className="expertise-desc">{item?.desc}</p>
                                                            </div>
                                                        </Rotate>
                                                        <span className="expertise-desc-outer"></span>
                                                    </div>
                                                </Grid>
                                            ))
                                        }
                                    </Grid>

                                </Container>
                            </section>
                        }
                        <section style={{ backgroundImage: `url("${resourceBg}")`, padding: '70px 0px' }}>
                            {/* <Fade left>
            <div className="process-box-main">
                <h2>
                    How do we hire a resource<br></br>
                    through Mobilos<span>.</span>
                </h2>
            </div>
        </Fade> */}
                            <Container>
                                <Grid container spacing={isXSScreen ? 1 : 3} justify="center" className="mr-btm50">
                                    <Grid item xs={12} sm={12} md={8} lg={8} >
                                        <Fade left>
                                            <div className="detail-main-head text-center">
                                                <Typography component='h3'>How do we hire a resource<br />through Mobilos<span>.</span></Typography>
                                            </div>
                                        </Fade>
                                    </Grid>
                                </Grid>
                                <Grid container spacing={isXSScreen ? 1 : 5} >
                                    {resourceMobilos.map((item, index) => (
                                        <Grid item xs={12} sm={12} lg={4} >
                                            <Fade Bottom>
                                                <div className="process-content-box" >
                                                    <div>
                                                        <img src={item.img} />
                                                    </div>
                                                    <div className="process-text-box">
                                                        <h2>{item.heading}</h2>
                                                        <p className="resource-text">{item.text}</p>
                                                    </div>
                                                </div>
                                            </Fade>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Container>
                        </section>

                    </section >

            }
        </>
    );
}

//what is needed at start
const mapStateToProps = ({ generalReducer }) => {
    const { loading, error, success, techData } = generalReducer;
    return { loading, error, success, techData };
};
//which actions our function can dispatch
const mapDispatchToProps = (dispatch) => {
    return {
        getTechnologyByIdStart: (data) => dispatch(actions.getTechnologyById(data))
    };
};
export default connect(mapStateToProps, mapDispatchToProps)(Hiring);
