import React, { useEffect, useState } from "react";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import { Container, Grid, Typography, Box, Card, Divider, Chip, Button, useMediaQuery } from "@material-ui/core";
import { team1, team2, team3, team4, upRightArrow, profile1, profile2, profile3, profile4 } from "../../../assets/images/images";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { AnimatedIcon, Loader } from "../../../components";
import { withRouter } from "react-router-dom";
import { Fade, Flip } from 'react-reveal';
import Jump from 'react-reveal/Jump';
import Reveal from 'react-reveal/Reveal';

const teamData = [
    { img: profile2, name: 'Misha Khan', designation: 'UI/UX Designer', review: 'Misha Khan has an excellent command on UI/UX.' },
    { img: profile1, name: 'Abdul Salam', designation: 'Graphic Designer', review: 'Abdul Salam has an excellent command on Graphics.' },
    { img: profile4, name: 'Amira Khattak', designation: 'Business Analyst', review: 'Amira Khattak has an excellent Views on Analytics.' },
    { img: profile3, name: 'Hassan Zia', designation: 'HR Manager', review: 'Hassan Zia has an excellent command Employee Benefits.' },
]

function Team(props) {

    const [selectedHearts, setSelectedHearts] = useState([]);
    const isXSScreen = useMediaQuery('(max-width:767px)');
    const [employeeData, setEmployee] = useState([]);

    const fetchEmployee = () => {
        props.getEmployeeStart();
    }

    useEffect(() => {
        fetchEmployee();
    }, []);

    useEffect(() => {
        if (props?.employeeData?.data) {
            setEmployee(props?.employeeData?.data);
        }
    }, [props?.employeeData]);

    // const handleClick = (index) => { // toggle heart color of clicked index
    //     setSelectedHearts(prevSelectedHearts => {
    //         if (prevSelectedHearts.includes(index)) {
    //             return prevSelectedHearts.filter(item => item !== index);
    //         } else {
    //             return [...prevSelectedHearts, index];
    //         }
    //     });
    // };

    function TeamsData({ }) {
        // console.log("employeeData?.length ",employeeData?.length, employeeData1, employeeData1?.length);
        return (
            <>
                {
                    (props?.employeeData?.data?.length <= 0) ? <Loader />
                        :
                        (props?.employeeData?.data || []).map((item, index) => (
                            <div key={index} >
                                {/* <Fade bottom> */}
                                <Card className="prof-team-card">
                                    {/* <div className="prof-team-heart-icn cursor-pointer">
                                            <svg onClick={() => handleClick(index)} width="14" width="14" height="14" viewBox="0 0 14 14" fill={selectedHearts.includes(index) ? 'none' : '#1A8FE3'} xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.2082 0.534912C9.55136 0.545129 8.90883 0.728493 8.34551 1.06649C7.78218 1.40448 7.31802 1.88514 6.99989 2.45991C6.68177 1.88514 6.21761 1.40448 5.65428 1.06649C5.09096 0.728493 4.44842 0.545129 3.79156 0.534912C2.74444 0.580407 1.75789 1.03848 1.04743 1.80905C0.336979 2.57962 -0.0396269 3.60005 -0.000105711 4.64741C-0.000105711 8.59949 6.39089 13.1641 6.66273 13.3577L6.99989 13.5963L7.33706 13.3577C7.60889 13.1652 13.9999 8.59949 13.9999 4.64741C14.0394 3.60005 13.6628 2.57962 12.9524 1.80905C12.2419 1.03848 11.2553 0.580407 10.2082 0.534912Z" />
                                            </svg>
                                        </div> */}
                                    <div className="prof-team-img-outer">
                                        <img alt="team" src={item?.image} className="img-responsive object-fit prof-team-img" />
                                    </div>
                                    <Typography paragraph className="team-name">
                                        {item?.name}
                                    </Typography>
                                    <Typography paragraph className="team-designation">
                                        {item?.job_title}
                                    </Typography>
                                    <Typography className="team-review" title={item?.reviews} >
                                        {item?.reviews}
                                    </Typography>
                                    <div className="team-skill-chip-outer">
                                        {
                                            item.skills.split(',').slice(0, 4).map((skill) =>
                                                <Chip label={skill} className="skill-chip" />
                                            )
                                        }
                                    </div>
                                    <Button
                                        className="team-profile-btn"
                                        endIcon={<AnimatedIcon icon={upRightArrow} height={20} width={20} />}
                                        onClick={() => props.history.push({ pathname: '/contact-us' })}
                                    >
                                        Hire Now
                                    </Button>
                                </Card>
                                {/* </Fade> */}
                            </div>
                        ))

                }
            </>
        );
    }
    return (
        <Container>
            <Flip left>
                <Grid container spacing={3} justify={isXSScreen ? "left" : "center"}>
                    <Grid item xs={12} sm={12} md={8}>
                        <div className="home-main-head text-center">
                            <Typography component='h3'>Find Experienced Professionals<span>.</span></Typography>
                            {/* <Typography component='h3'>Highly Rated Professionals At Mobilos<span>.</span></Typography> */}
                            <Typography component='p'>
                                Instantly secure the services of skilled developers, designers, and engineers.
                            </Typography>
                            {/* <Typography component='p'>
                                Experience the best global tech talent and enjoy the tech world without getting exhausted through
                                the hiring process. Hire an expert developer, designer and an engineer now.
                            </Typography> */}
                        </div>
                    </Grid>
                </Grid>
            </Flip>
            {/* 
            <Box sx={{ display: { xs: 'none', sm: 'none', md: 'none', lg: 'block' } }}>
                <Grid container spacing={3} className="prof-team-outer" >
                    <TeamsData />
                </Grid>
            </Box> */}
            <Box display={{ xs: 'block', sm: 'block', md: 'block', lg: 'block' }}>
                {/* <Fade left> */}
                <Grid container spacing={2} className="prof-team-outer" >
                    <OwlCarousel className='owl-theme' items={4} dots={true}
                        autoplay={true}
                        autoWidth={false}
                        loop={true}
                        responsive={{
                            0: {
                                items: 1,
                                stagePadding: 20,
                                margin: 20,
                            },
                            600: {
                                items: 1,
                                stagePadding: 20,
                                margin: 20
                            },
                            768: {
                                items: 2,
                                stagePadding: 0,
                                margin: 15
                            },
                            992: {
                                items: 2,
                                stagePadding: 0,
                                margin: 15,

                            },
                            1000: {
                                items: 3,
                                stagePadding: 0,
                                margin: 15,

                            },
                            1200: {
                                items: 4,
                                stagePadding: 0,
                                margin: 20,
                            },
                            1366: {
                                items: 4,
                                stagePadding: 0,
                                margin: 20,
                            },
                            1600: {
                                items: 4,
                                stagePadding: 0,
                                margin: 23,
                            },
                            1920: {
                                items: 4,
                                stagePadding: 0,
                                margin: 23,
                            }

                        }
                        }
                    >
                        <TeamsData />
                    </OwlCarousel>
                </Grid>
                {/* </Fade> */}
            </Box>
        </Container >
    );
}

//what is needed at start
const mapStateToProps = ({ generalReducer }) => {
    const { loading, error, success, employeeData } = generalReducer;
    return { loading, error, success, employeeData };
};
//which actions our function can dispatch
const mapDispatchToProps = (dispatch) => {
    return {
        getEmployeeStart: (data) => dispatch(actions.getEmployee(data))
    };
};
export default connect(mapStateToProps, mapDispatchToProps)(withRouter(Team));
