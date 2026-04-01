import React, { useEffect, useState } from "react";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import "../scss/contactus.scss";
import "../scss/hiring.scss";
import { Container, Grid, Typography, Box, Card, Divider, Chip, Button, useMediaQuery } from "@material-ui/core";
import { developerBG } from "../../../assets/images/images";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { AnimatedIcon } from "../../../components";
import { withRouter } from "react-router-dom";
import { Fade, Reveal, Flip, Zoom, Rotate } from 'react-reveal';
import Jump from 'react-reveal/Jump';

const expertise = [
    { text: 'Java App Development', description: 'With a strong grip on Springboot, Springcloud, Spring MVC, Hibernate, and Microservice architecture, our developers are equipped to deliver solutions.' },
    { text: 'App Enhancement', description: 'Our app enhancement services include updating and maintaining legacy applications that utilize Java in their programming.' },
    { text: 'Integration Solutions', description: 'We have gained expertise across various technologies and excel in supporting businesses with the implementation of intricate application integrations.' },
    { text: 'Java SaaS & PaaS Development', description: 'Hire our Java developers for end-to-end services of SaaS application and PaaS including design, implementation, deployment and maintenance.' },
    { text: 'API Integration', description: 'Our company specializes in delivering tailored Java API development and integration services. Whether you require Custom or Existing API, we have you covered. ' },
    { text: 'Enterprise App Development', description: 'With their comprehensive skill set, our talented full-stack Java developers will ensure the successful completion of your product.' },
]

function DeveloperExpertise(props) {
    const { technologyData } = props;
    const isXSScreen = useMediaQuery('(max-width:767px)');

    return (
        <Container>
            <Grid container spacing={isXSScreen ? 1 : 3} justify="center" className="">
                <Grid item xs={12} sm={12} md={8} lg={8} >
                    <Jump>
                        <div className="detail-main-head text-center">
                            {/* <Typography component='h3'>Java Developer’s Expertise<span>.</span></Typography> */}
                            <Typography component='h3'>{technologyData?.service_heading}<span>.</span></Typography>
                            <Typography component='p'>
                                {technologyData?.service_para}
                            </Typography>
                            {/* <Typography component='p'>
                                Offering the most professional Java services that won’t disappoint!
                            </Typography> */}
                        </div>
                    </Jump>
                </Grid>
            </Grid>
            <Grid container spacing={isXSScreen ? 1 : 3}  >
                {
                    (technologyData?.services || []).map((item, index) => (
                        <Grid item xs={12} sm={12} md={4} key={index} className="dev-grid-mrgn"  >
                            <div className="dev-expertise-outer">
                                <Rotate top left>
                                    <div className="positionRelative">
                                        <span className="dev-disc"></span>
                                        <h2 className="dev-expertise-text">{item?.title}</h2>
                                    </div>
                                    <div className="">
                                        <p className="dev-expertise-desc">{item?.desc}</p>
                                    </div>
                                </Rotate>
                            </div>
                        </Grid>
                    ))
                }
            </Grid>

        </Container>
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
export default connect(mapStateToProps, mapDispatchToProps)(withRouter(DeveloperExpertise));
