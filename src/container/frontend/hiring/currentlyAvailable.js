import React, { useEffect, useState } from "react";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import "../scss/contactus.scss";
import "../scss/hiring.scss";
import { Container, Grid, Typography, Box, Card, Divider, Chip, Button, useMediaQuery } from "@material-ui/core";
import { profile1, profile2, profile3, profile4, upRightArrow } from "../../../assets/images/images";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { AnimatedIcon, Loader } from "../../../components";
import { withRouter } from "react-router-dom";
import { Fade, Reveal, Flip, Zoom } from 'react-reveal';
import Jump from 'react-reveal/Jump';
import { Helmet } from "react-helmet";

const teamData = [
    { img: profile1, name: 'Abdul Salam', designation: 'UI/UX Designer', review: 'Abdul Salam has an excellent command on UI/UX.' },
    { img: profile2, name: 'Saad Ullah', designation: 'Business Analyst', review: 'Saad Ullah has been working as UI/UX designer for 10 years.' },
    { img: profile3, name: 'Miesha Khattak', designation: 'HR Manager', review: 'Miesha Khattak is UI Engineer, studying UI Usability' },
    { img: profile4, name: 'Sundas Khan', designation: 'Graphic Desginer', review: 'Sundas Khan has an excellent command on UI/UX.' },
]

function CurrentlyAvailable(props) {
    const { technologyData, id } = props;
    const isXSScreen = useMediaQuery('(max-width:767px)');

    const [showLoader, setShowLoader] = useState(true);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setShowLoader(false);
        }, 1000);
        return () => {
            clearTimeout(timeout);
        };
    }, [props.loading]);

    return (
        <>
            {
                showLoader ? <Loader />
                    :
                    <Container>
                        <Grid container spacing={3} justify="center">
                            <Grid item xs={12} sm={12} md={8} lg={8}>
                                <Jump>
                                    <div className="home-main-head text-center">
                                        {/* <Typography component='h3'>UI/UX Engineers <br /> Currently Available<span>.</span></Typography> */}
                                        <Typography component='h3'>{technologyData?.heading2}<span>.</span></Typography>
                                        <Typography component='p'>
                                            {technologyData?.para2}
                                        </Typography>
                                        {/* <Typography component='p'>
                                Hire a UI/UX Engineer for excellent UI/UX design solutions for your project.
                                Our talented UX/UX designers promise top-notch project management and on-time project completion.
                            </Typography> */}
                                    </div>
                                </Jump>
                            </Grid>
                        </Grid>
                        {/* <Box sx={{ display: { xs: 'none', sm: 'none', md: 'none', lg: 'block' } }}> */}
                        <Grid container spacing={3} className="prof-team-outer-detail" >
                            {
                                (technologyData?.employeesData || []).map((item, index) => (
                                    <Grid item xs={12} sm={12} md={3} key={index} >
                                        <Fade bottom>
                                            <Card className="prof-team-card-detail">
                                                <div className="prof-team-img-detail">
                                                    <img alt="team" src={item?.image} loading="lazy" className="img-responsive object-fit" />
                                                </div>
                                                <Typography paragraph className="team-name-detail">
                                                    {item?.name}
                                                </Typography>
                                                <Typography paragraph className="team-designation-detail">
                                                    {item?.job_title}
                                                </Typography>
                                                <Typography paragraph className="team-review-detail" title={item?.reviews} >
                                                    {item?.reviews}
                                                </Typography>
                                                <div className="team-skill-chip-outer-detail">
                                                    {
                                                        item?.skills.split(',').slice(0, 4).map((skill) =>
                                                            <Chip label={skill} className="skill-chip-detail" />
                                                        )
                                                    }
                                                    {/* <Chip label="Designing" className="skill-chip-detail" />
                                        <Chip label="Figma" className="skill-chip-detail" /> */}
                                                </div>

                                                <Button
                                                    className="team-profile-btn-detail"
                                                    endIcon={<AnimatedIcon icon={upRightArrow} height={20} width={20} />}
                                                    onClick={() => props.history.push({ pathname: '/contact-us', state: { id: id } })}
                                                >
                                                    Hire Now
                                                </Button>
                                            </Card>
                                        </Fade>
                                    </Grid>
                                ))
                            }
                        </Grid>
                        {/* </Box> */}
                        {/* <Box sx={{ display: { xs: 'block', sm: 'block', md: 'block', lg: 'none' } }}>
                <Fade left>
                    <Grid container spacing={3} className="prof-team-outer-detail" >
                        <OwlCarousel className='owl-theme' dots={true} loop={false} items={1}
                            responsive={{
                                0: {
                                    items: 1,
                                    stagePadding: 20,
                                    nav: false,
                                    dots: true,
                                }
                            }}
                        >
                            {
                                (teamData || []).map((item, index) => (
                                    <Card className="prof-team-card-detail" key={index}>
                                        <div className="prof-team-img-detail">
                                            <img alt="team" src={item?.img} className="img-responsive object-fit" />
                                        </div>
                                        <Typography paragraph className="team-name-detail">
                                            {item?.name}
                                        </Typography>
                                        <Typography paragraph className="team-designation-detail">
                                            {item?.designation}
                                        </Typography>
                                        <Typography paragraph className="team-review-detail">
                                            {item?.review}
                                        </Typography>
                                        <div className="team-skill-chip-outer-detail">
                                            <Chip label="Designing" className="skill-chip-detail" />
                                            <Chip label="Figma" className="skill-chip-detail" />
                                        </div>

                                        <Button
                                            className="team-profile-btn-detail"
                                            endIcon={<AnimatedIcon icon={upRightArrow} height={20} width={20} />}
                                        >
                                            Hire Now
                                        </Button>
                                    </Card>
                                ))
                            }
                        </OwlCarousel>
                    </Grid>
                </Fade>
            </Box> */}
                    </Container>
            }
        </>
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
export default connect(mapStateToProps, mapDispatchToProps)(CurrentlyAvailable);
