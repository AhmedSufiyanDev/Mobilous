import React, { useEffect, useState } from "react";
import { useStyles } from "./styles";
import { withStyles } from '@material-ui/core/styles';
import { generalStyles } from "../general/general";
import * as actions from "../../../store/actions";
import { connect } from "react-redux";
import "../scss/general.scss";
import "../scss/contactus.scss";
import { Container, Grid, FormControl, TextField, Select, MenuItem, Button, Card, useMediaQuery, Checkbox } from "@material-ui/core";
import {
  bgContactUs, upRightArrowIcon,
  // Icons
  message, phone, upRightArrow, way
} from "../../../assets/images/images";
import FAQ from './../general/faq';
import { AnimatedIcon, Loader } from "../../../components";
import { Alert } from '../../../components'
import { InputError } from "../../../components/index";
import { validateInputs } from "../../../services/utils";
import { Fade, Reveal, Bounce } from 'react-reveal';
// import Autocomplete from '@material-ui/lab/Autocomplete';
import Autocomplete, { createFilterOptions } from '@material-ui/lab/Autocomplete';
import { data } from '../../../environment';

function Iframe(props) {
  const iframe = '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.37411176673!2d-77.0778967!3d38.892559399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b65fb6519475%3A0x7599bc5e8f3d47f8!2s1610%20N%20Queen%20St%2C%20Arlington%2C%20VA%2022209%2C%20USA!5e0!3m2!1sen!2s!4v1704091340561!5m2!1sen!2s" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
  // const iframe = '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3103.031293307202!2d-77.3633935161522!3d38.946113470909516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b6481435b2fe49%3A0xdef963c8ba349808!2s11890%20Sunrise%20Valley%20Dr%20%23564%2C%20Reston%2C%20VA%2020191%2C%20USA!5e0!3m2!1sen!2s!4v1687505225493!5m2!1sen!2s" width="100%" height="450" style="border:0;" allowfullscreen=""  referrerpolicy="no-referrer-when-downgrade"/>'
  return (
    <div dangerouslySetInnerHTML={{ __html: iframe }} />
  );
}

function ContactUs(props) {
  const classes = useStyles();
  const generalClasses = generalStyles();
  const isSmallScreen = useMediaQuery('(max-width:1279px)');
  const isXSScreen = useMediaQuery('(max-width:767px)');

  const [techId, setTechId] = useState(props?.location?.state?.id || '');
  const [departments, setDepartments] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState([]);


  const [values, setValues] = useState({
    name: "",
    email: "",
    mobile_no: "",
    company_name: "",
    technology_id: techId ? techId : " ",
    message: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    mobile_no: "",
    technology_id: "",
    message: ""
  });

  // const [options, setOptions] = useState([]);
  // useEffect(() => {
  //   const techOptions = Object.keys(props?.allTechnologyData?.data).map((category) => ({
  //     category: category,
  //     subCategories: props?.allTechnologyData?.data[category],
  //   }));
  //   setOptions(techOptions);
  // }, [props?.allTechnologyData?.data]);


  const handleChange = (prop) => (event) => {
    setValues({ ...values, [prop]: event?.target?.value });
    setErrors({
      ...errors,
      [prop]: ''
    });
    // console.log(values);
  };

  const submitContactUs = (e) => {
    e.preventDefault();
    let { name, email, mobile_no, company_name, technology_id, message } = values;
    let data = { name, email, mobile_no, technology_id, message }
    let recordedErrors = validateInputs(data);

    if (Object.keys(recordedErrors).length > 0) {
      setErrors(recordedErrors);
    }
    else {
      // console.log(data);
      props.submitContactUsStart({ name, email, mobile_no, company_name, technology_id, message });
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  useEffect(() => {
    if (props?.successContactUs) {
      setValues({
        name: "",
        email: "",
        mobile_no: "",
        company_name: "",
        technology_id: " ",
        message: ""
      });
      setTimeout(() => {
        props.messageHandler()
      }, 3000)
    }
  }, [props?.successContactUs]);

  const StyledSelect = withStyles({
    icon: {
      marginRight: "20px",
      color: "#1A8FE3",
    }
  })(Select);
  // const toOptions = (category, depth = 0, parentId = null) => {
  //   const { id, name, childCategories = [] } = category;
  //   const children = childCategories.flatMap((child) =>
  //     toOptions(child, depth + 1, id)
  //   );
  //   const option = {
  //     id,
  //     name,
  //     depth,
  //     parentId,
  //     matchTerms: [name].concat(children.map((obj) => obj.name))
  //   };
  //   return [option].concat(children);
  // };

  // const optionsList = data.flatMap((category) => toOptions(category));

  const handleSelectionChange = (event, value) => {
    setSelectedOptions(value || []); // Initialize with an empty array if value is null or undefined
  };
  return (
    <section>
      {(props?.successContactUs) &&
        <Alert type={'success'} message={props?.successContactUs} />
      }
      {(props?.error) &&
        <Alert type={'error'} message={props?.error} />
      }

      <div className="main-section-height"></div>

      {/* Section-1 Contact Us Banner */}
      <section>
        <div className="banner-topbt-padd">
          <div className="bg-banner-padding">
            <div className={`contact-us-banner d-flex align-items-center`} style={{ backgroundImage: `url(${bgContactUs})` }} >
              <Container>
                <div className="banner-content">
                  <h2>Contact Us</h2>
                  <p>Reach out and see what we can do for you
                  </p>
                </div>
              </Container>
            </div>
          </div>
        </div>
      </section>
      {/* End */}

      {/* Section-2 Keep In Touch With Us */}
      <section>
        <div className="contact-us-bg-padding">
          <Container>
            <Grid container spacing={isSmallScreen ? 4 : 10} >
              <Grid item xs={12} sm={12} md={12} lg={6}>
                <Fade left>
                  <div className="keep-in-touch">
                    <h4>Work with us!</h4>
                    <p>Connect now to get the best services for your business!</p>
                    <ul>
                      <li>
                        <span className="keep-in-touch-list-span contact-icon-disc" >
                          <AnimatedIcon icon={way} height={33} width={33} />
                        </span>
                        <div>
                          <p>Address</p>
                          <span>
                            Mobilos LLC 1610A N Queen St, Apt 214, Arlington, VA, 22209, USA
                            {/* Business Square, Rockville Building Plot # 67,
                            Block A Gulberg Greens, Islamabad, Islamabad
                            Capital Territory 44000 */}
                          </span>
                        </div>
                      </li>
                      <li>
                        <span className="keep-in-touch-list-span contact-icon-disc">
                          <AnimatedIcon icon={phone} height={33} width={33} />
                        </span>
                        <div>
                          <p>Phone</p>
                          <span>
                            +1 202 758 4481
                          </span>
                        </div>
                      </li>
                      <li>
                        <span className="keep-in-touch-list-span contact-icon-disc">
                          <AnimatedIcon icon={message} height={33} width={33} />
                        </span>
                        <div>
                          <p>Email</p>
                          <span>
                            info@mobilos.us
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                </Fade>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={6}>
                <Fade right>
                  <div className="contact-card-outer">
                    <Card className='contact-card' elevation={0}>
                      <div>
                        <h3>Looking for help?</h3>
                        <p>Fill the form and Let us know about your business plans.</p>
                        <Grid container spacing={3} className="cont-mb-20">
                          {/* <form className={''} noValidate autoComplete="off"> */}
                          <Grid item xs={12} sm={12} md={6} lg={6}>
                            <div className='input-label-div'>
                              <label className={`contact-field-label`}>Name<span>*</span></label>
                              {errors.name && <InputError
                                message={errors.name}
                              />}
                            </div>
                            <TextField
                              className={classes.root}
                              variant="outlined"
                              placeholder='Enter Name'
                              fullWidth
                              name="name"
                              value={values.name}
                              onChange={handleChange('name')}
                              autoComplete="off"
                              required
                            />
                          </Grid>
                          <Grid item xs={12} sm={12} md={6} lg={6}>
                            <div className='input-label-div'>
                              <label className={`contact-field-label`}>Company Name (Optional)</label>
                            </div>
                            <TextField
                              className={classes.root}
                              variant="outlined"
                              placeholder='Enter Company Name'
                              fullWidth
                              name="company_name"
                              value={values.company_name}
                              onChange={handleChange('company_name')}
                              autoComplete="off"
                            />
                          </Grid>
                          <Grid item xs={12} sm={12} md={6} lg={6}>
                            <div className='input-label-div'>
                              <label className={`contact-field-label`}>Contact Number<span>*</span></label>
                              {errors.mobile_no && <InputError
                                message={"Invalid mobile no"}
                              />}
                            </div>
                            <TextField
                              className={classes.root}
                              variant="outlined"
                              placeholder='+92XXXXXXXXX'
                              fullWidth
                              name="mobile_no"
                              value={values.mobile_no}
                              onChange={handleChange('mobile_no')}
                              required
                            />
                          </Grid>
                          <Grid item xs={12} sm={12} md={6} lg={6}>
                            <div className='input-label-div'>
                              <label className={`contact-field-label`}>Email<span>*</span></label>
                              {errors.email && <InputError
                                message={"Invalid email"}
                              />}
                            </div>
                            <TextField
                              className={classes.root}
                              variant="outlined"
                              placeholder='example@gmail.com'
                              fullWidth
                              name="email"
                              value={values.email}
                              onChange={handleChange('email')}
                              required
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <div className='input-label-div'>
                              <label className={`contact-field-label`}>Required Service<span>*</span></label>
                              {errors.technology_id && <InputError
                                message={"Service is required"}
                              />}
                            </div>
                            <div className={classes.dropdown}>
                              {/* <Autocomplete
                                options={options}
                                // getOptionLabel={(option) => option?.subCategories[0].name}
                                // getOptionLabel={(option) => option?.category}
                                // getOptionLabel={(option) => option.subCategories.find(subCategory => subCategory._id === values.technology_id)?.name || ''}
                                getOptionLabel={(option) => {
                                  const subCategory = option.subCategories.find(subCategory => subCategory._id === values?.technology_id);
                                  return subCategory ? subCategory.name : '';
                                }}
                                // onChange={handleChange('department_id')}


                                renderOption={(option) => (
                                  <React.Fragment >
                                    <span>
                                      <span style={{ width: '100%' }} ><strong>{option.category}</strong></span>
                                      <ul style={{ width: '100%' }}>
                                        {option.subCategories.map((subCategory) => (
                                          <MenuItem
                                            key={subCategory._id}
                                            value={subCategory._id}
                                            onClick={(event) => handleChange('technology_id')({ target: { value: subCategory._id } })}
                                          >
                                            {subCategory.name}
                                          </MenuItem>
                                        ))}
                                      </ul>
                                    </span>
                                  </React.Fragment>
                                )}
                                renderInput={(params) =>
                                (
                                  <TextField
                                    {...params}
                                    variant="outlined"
                                    fullWidth
                                    name="technology_id"
                                    value={values.technology_id || ''}
                                    onChange={handleChange('technology_id')}
                                    required
                                    label="Select A Required Service"
                                  />
                                )
                                }
                              /> */}


                              <StyledSelect
                                variant="outlined"
                                fullWidth
                                name="technology_id"
                                value={values.technology_id}
                                onChange={handleChange('technology_id')}
                                required
                              >
                                <MenuItem value=" " disabled>Select A Required Service</MenuItem>
                                {
                                  (props?.allTechnologyData?.data || []).map((technology) =>
                                    <MenuItem value={technology._id}>{technology.name}</MenuItem>
                                  )
                                }
                              </StyledSelect>
                            </div>
                          </Grid>
                          <Grid item xs={12}>
                            <div className='input-label-div'>
                              <label className={`contact-field-label`}>Messages<span>*</span></label>
                              {errors.message && <InputError
                                message={errors.message}
                              />}
                            </div>
                            <TextField
                              className={classes.root}
                              variant="outlined"
                              name="message"
                              value={values.message}
                              onChange={handleChange('message')}
                              fullWidth
                              placeholder="Let Us Know How Can We Help You?"
                              multiline
                              rows={4}
                            />
                          </Grid>
                          {/* </form> */}
                        </Grid>
                        {
                          props?.contactLoading ? <Loader rootClass={false} size={30} />
                            :
                            <Button
                              onClick={submitContactUs}
                              className="contact-button"
                              // endIcon={<img src={upRightArrow} />}
                              endIcon={<AnimatedIcon icon={upRightArrow} height={20} width={20} />}
                            >
                              Send Message
                            </Button>
                        }
                      </div>
                    </Card>
                  </div>
                </Fade>
              </Grid>
            </Grid>
          </Container>
        </div>
      </section>
      {/*  */}

      {/* Section-3 Google Map */}
      <section>
        <div className="bg-banner-padding iframe-div-outer">
          <Iframe />
        </div>
      </section>
      {/* End */}

      {/* Section-7 FAQ */}
      {/* <section>
        <div className="hire-bg-padding">
          <FAQ />
        </div>
      </section> */}
      {/* End */}

    </section>
  );
}

//what is needed at start
const mapStateToProps = ({ generalReducer }) => {
  const { loading, contactLoading, error, success, departmentsData, successContactUs, allTechnologyData } = generalReducer;
  return { loading, contactLoading, error, success, departmentsData, successContactUs, allTechnologyData };
};
//which actions our function can dispatch
const mapDispatchToProps = (dispatch) => {
  return {
    submitContactUsStart: (data) => dispatch(actions.submitContactUs(data)),
    messageHandler: () => dispatch(actions.messageHandler())
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(ContactUs);
