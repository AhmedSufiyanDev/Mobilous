import React, { useEffect, useState } from "react";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import { Container, Grid, Typography } from "@material-ui/core";
import { ourClientBoxBG, leftArrowIcon, rightArrowIcon } from "../../../assets/images/images";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { Fade, Reveal } from 'react-reveal';

const reviewData = [
    {
        review: 'Technical expertise and project management are strong suits at Mobilos. We had a great working relationship with the team.',
        designation: 'CEO RockMobile',
        name: 'Umer Farooq Afridi',
    },
    {
        review: 'The whole process of working with Mobilos from selecting resources till project delivery was streamlined, efficient and on-time. Highly Recommended!',
        name: 'Team LeadUp',
        designation: ''
    },
    {
        review: 'Highly appreciate the professional attitude and exceptional services by team at Mobilos. ',
        name: 'Saad Khan – Serai',
        designation: '',
    },
    {
        review: 'We are thankful to the Mobilos team for delivering best quality services! Keep up the good work.',
        name: 'Medcheck',
        designation: ''
    },
    {
        review: 'Very good experience working with Mobilos as deadlines were met and quality of work was upto the mark.',
        name: 'RVYU',
        designation: ''
    },
    {
        review: 'Hired a cross-functional team through Mobilos and found all resources proved to be very dedicated and hardworking.',
        name: 'Centaur',
        designation: ''
    },
    {
        review: 'The team at Mobilos values and incorporates customer feedback while managing deadlines expertly. Expectations exceeded!',
        name: 'Safa',
        designation: ''
    },
    {
        review: 'With expertise and specific knowledge in Fintech services, the resources from Mobilos were a great help in our projects.',
        name: 'Varsity Wallet',
        designation: ''
    }
]


function ClientFeedback(props) {

    return (
        <Container>
            <Fade left>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <div className="client-feedback-round" style={{ backgroundImage: `url(${ourClientBoxBG})` }}>
                            <div className="client-feedback-round-inner">
                                <div className="client-feed-title">
                                    Client Testimonials
                                </div>
                                <OwlCarousel className='owl-theme' dots={false} nav loop={true} items={1}
                                    autoplay={true}
                                    autoplaySpeed={3000}
                                    navText={[
                                        `<img src=${leftArrowIcon} />`,
                                        `<img src=${rightArrowIcon} />`,
                                    ]}
                                    responsive={{
                                        0: {
                                            items: 1,
                                            stagePadding: 20,
                                            nav: false,
                                            dots: true,
                                        },
                                        767: {
                                            items: 1,
                                            stagePadding: 20,
                                            nav: false,
                                            dots: true,
                                        },
                                        1199: {
                                            items: 1,
                                            navText: [
                                                `<img src=${leftArrowIcon} />`,
                                                `<img src=${rightArrowIcon} />`,
                                            ],
                                            stagePadding: 20,
                                            nav: true,
                                            dots: false,
                                        }
                                    }}
                                >

                                    {(reviewData || []).map((item, index) => (
                                        <div className="client-feed-content" key={index} >
                                            <Typography component='p'>
                                                {item?.review}
                                            </Typography>
                                            <span className="client-feed-name">{item?.name ? item?.name : '--'}</span>
                                            <span className="client-feed-occ">{item?.designation ? item?.designation : '--'}</span>
                                        </div>
                                    ))}
                                </OwlCarousel>
                            </div>
                        </div>
                    </Grid>
                </Grid>
            </Fade>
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
export default connect(mapStateToProps, mapDispatchToProps)(ClientFeedback);
