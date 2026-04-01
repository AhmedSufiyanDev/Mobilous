import React, { useEffect, useState } from "react";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import { Container, Grid, Typography, Box, Card, CardMedia, CardContent } from "@material-ui/core";
import { portfolio1, portfolio2, portfolio3, portfolio4, portfolio5, portfolio6, } from "../../../assets/images/images";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { Fade, Reveal, Bounce } from 'react-reveal';
import Pulse from 'react-reveal/Pulse';
import { withRouter } from "react-router-dom";

const portfolioData = [
    { img: portfolio1, title: 'OTT Platforms', description: 'All-in-one providers that helps you launch your own Streaming service', url: 'https://rockvale.sa/vidly-mobilos/index.php' },
    { img: portfolio2, title: 'IOT Tracking Platform', description: 'Advanced tracking features for fleet management and car safety', url: 'https://rockvale.sa/mobilos-tryppk/index.php' },
    { img: portfolio3, title: 'Fintech Services', description: 'Empowering merchants to make quick and secure payments', url: 'https://rockvale.sa/ropaylanding-mobilos/index.php' },
    // { img: portfolio4, title: 'Development & IT', description: 'Web development, with HTML, CSS, JavaScript and PHP' },
    // { img: portfolio5, title: 'IOT Tracking Platform', description: 'Advanced tracking features for fleet management and car safety' },
    // { img: portfolio6, title: 'Development & IT', description: 'Web development, with HTML, CSS, JavaScript and PHP' },
]

function Portfolio(props) {

    return (
        <Container>
            <Pulse>
                <Grid container spacing={3} justify="center">
                    <Grid item xs={12} sm={12} md={8}>
                        <div className="home-main-head text-center">
                            <Typography component='h3'>Our Solutions<span>.</span></Typography>
                            <Typography component='p'>
                            Delivering the best solutions and services in the field of Fintech, OTT and Tracking platform.
                            </Typography>
                        </div>
                    </Grid>
                </Grid>
            </Pulse>
            {/* <Box sx={{ display: { xs: 'none', sm: 'none', md: 'none', lg: 'block' } }}> */}
            <Grid container spacing={4}>
                {
                    (portfolioData || []).map((item, index) => (
                        <Grid item xs={12} sm={12} md={4}>
                            <Fade left>
                                <Card className="portfolio-card cursor-pointer" onClick={() => props.history.push({ pathname: '/product', state: { url: item?.url } })}>
                                    <CardMedia
                                        className="img-full img-responsive object-fit portfolio-img-height"
                                        component="img"
                                        src={item?.img}
                                        alt="Image"
                                    />
                                    <CardContent className="portfolio-content">
                                        <Typography component="h3">
                                            {item?.title}
                                        </Typography>
                                        <Typography component="p">
                                            {item?.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Fade>
                        </Grid>
                    ))
                }
            </Grid>
            {/* </Box> */}
            {/* <Box sx={{ display: { xs: 'block', sm: 'block', md: 'block', lg: 'none' } }}>
                <Fade left>

                    <Grid container spacing={4}>
                        <OwlCarousel className='owl-theme' dots={true} loop={false} items={1}
                            responsive={{
                                0: {
                                    items: 1,
                                    // navText: [
                                    //     `<img src=${leftArrowIcon} />`,
                                    //     `<img src=${rightArrowIcon} />`,
                                    // ],
                                    stagePadding: 20,
                                    nav: false,
                                    dots: true,
                                }
                            }}
                        >
                            {
                                (portfolioData || []).map((item, index) => (
                                    <Card className="portfolio-card cursor-pointer" key={index}>
                                        <CardMedia
                                            className="img-full img-responsive object-fit portfolio-img-height"
                                            component="img"
                                            src={item?.img}
                                            alt="Image"
                                        />
                                        <CardContent className="portfolio-content">
                                            <Typography component="h3">
                                                {item?.title}
                                            </Typography>
                                            <Typography component="p">
                                                {item?.description}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                ))
                            }
                        </OwlCarousel>
                    </Grid>
                </Fade>
            </Box> */}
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
export default connect(mapStateToProps, mapDispatchToProps)(withRouter(Portfolio));
