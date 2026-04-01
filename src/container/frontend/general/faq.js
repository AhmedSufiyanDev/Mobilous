import React, { useEffect, useState } from "react";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/home.scss";
import { Container, Grid, Typography } from "@material-ui/core";
import SimpleAccordion from "../../../components/accordion/simpleAccordion";
import { Fade, Reveal, Flip, Zoom, Roll } from 'react-reveal';
import Jump from 'react-reveal/Jump';

const faqs = [
    { questions: 'How do I hire a resource through Mobilos?', answer: hireStepsAnswer() },
    { questions: 'How much time does the hiring process take?', answer: "Typically, the whole process takes about 3-4 working days, subject to both party's availability." },
    { questions: 'Why should I use Mobilos for hiring?', answer: whyMobilosAnswer() },
    // { questions: 'Lets Answer your most Frequent Asked Questions', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
]
function hireStepsAnswer() {
    return (
        <>
            <p style={{ marginBottom: '0px' }}><strong>Step 1 - Requirement Sharing</strong></p>
            <p style={{ marginTop: '0px' }}>We’ll schedule a short call to understand the skills and experience that you require!</p>
            <p style={{ marginBottom: '0px' }}><strong>Step 2 - Shortlisting</strong></p>
            <p style={{ marginTop: '0px' }}>Based on your requirements and the availability of resources within our talent pool, we’ll shortlist a few profiles for you!</p>
            <p style={{ marginBottom: '0px' }}><strong>Step 3 - Interviews and Selection</strong></p>
            <p style={{ marginTop: '0px' }}>Schedule interviews and select the best candidate for your project within a few days!</p>
        </>
    );
}
function whyMobilosAnswer() {
    return (
        <>
            <p style={{ marginBottom: '0px' }}><strong>Experienced Professionals</strong></p>
            <p style={{ marginTop: '0px' }}>We ensure that we provide the best resources who have 2+ years of experience in their fields.</p>
            <p style={{ marginBottom: '0px' }}><strong>Quality of work Guaranteed</strong></p>
            <p style={{ marginTop: '0px' }}>We are confident about the quality and speed of work, so you never have to worry about that</p>
            <p style={{ marginBottom: '0px' }}><strong>Convenient and Quick Process</strong></p>
            <p style={{ marginTop: '0px' }}>Follow the hiring process and get the best talent in 3-4 days without any hassle.</p>
        </>
    );
}

function FAQ(props) {

    return (
        <Container>
            <Jump>
                <Grid container spacing={3} justify="center">
                    <Grid item xs={12} sm={12} md={8}>
                        <div className="home-main-head-faq text-center">
                            <Typography component='h3'>Frequently Asked Questions<span>.</span></Typography>
                            <Typography component='p'>
                                Still have queries? Find out the answers to your most common questions here!
                            </Typography>
                        </div>
                    </Grid>
                </Grid>
            </Jump>
            <Reveal effect="fadeInUp">
                <Grid container spacing={3} justify="center" className="faq-outer" >
                    {
                        (faqs || []).map((item, index) => (
                            <Grid item xs={12} sm={12} md={12} >
                                <SimpleAccordion
                                    index={index}
                                    open={true}
                                    title={item.questions}
                                    children={
                                        <div className='accordin-content'>
                                            <p className='paragraph-accordin'>
                                                {item.answer}
                                            </p>
                                        </div>
                                    }
                                />
                            </Grid>
                        ))
                    }
                </Grid>
            </Reveal>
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
export default connect(mapStateToProps, mapDispatchToProps)(FAQ);
