import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Accordion from '@material-ui/core/Accordion';
import AccordionSummary from '@material-ui/core/AccordionSummary';
import AccordionDetails from '@material-ui/core/AccordionDetails';
import Typography from '@material-ui/core/Typography';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

const useStyles = makeStyles((theme) => ({

  root: {
    width: '100%',
    // background: 'transparent',
    // border: 'none',
    '& .Mui-expanded.MuiAccordionSummary-root': {
      // backgroundColor: '#F0F6FE',
      backgroundColor: '#FFFFFF',
    }
  },
  heading: {
    fontWeight: '500',
    fontSize: '19px',
    lineHeight: '37px',
    letterSpacing: '1px',
    // color: clicked ? '#181E2A' : '#FFFFFF',
    [theme.breakpoints.down('767')]: {
      fontSize: '13px',
      lineHeight: '20px',
      paddingRight: '10px',
    }
  },
  header: {
  },
  accordion: {
    borderRadius: "10px !important",
    background: 'rgba(107, 113, 119, 0.05)',
  },
  accordionDefault: {
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  accordionExpend: {
    border: '1px solid #3FB16B',
  },
  accordionSummary: {
    // border: '1px solid transparent',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    // backgroundColor: ' rgba(217, 217, 217, 0.2)',
    // background: 'rgba(36, 34, 40, 1)',
    background: 'rgba(36, 34, 40, 0.5)',
    height: '76px',
    padding: "0px 36px",
    '& .MuiIconButton-label svg path': {
      fill: '#FFFFFF'
    },
    '& .Mui-expanded': {
      '& .MuiIconButton-label svg path': {
        fill: '#1A8FE3'
      }
    },
    [theme.breakpoints.down('lg')]: {
      padding: "0px 30px",
      height: '65px',
    },
    [theme.breakpoints.down('767')]: {
      padding: "0px 25px 0px 16px",
    }
  },
  accordionDetails: {
    backgroundColor: '#242228',
    borderRadius: '0px 0px 9px 9px'
  },
}));

export default function SimpleAccordion(props) {
  const { title, children } = props;
  const classes = useStyles();
  const [clicked, setClicked] = React.useState(props.index === 0 ? true : false)

  return (
    <div className={classes.root}>
      <Accordion
        style={{
          // border: clicked ? '1px solid #1A8FE3' : (props.index === 0 ? '1px solid #1A8FE3' : '1px solid rgba(255, 255, 255, 0.1) '),
          border: clicked ? '1px solid #1A8FE3' : '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '10px',
          background: 'transparent',
          boxShadow: 'none',
        }}
        defaultExpanded={props.index === 0 ? true : false}
        onChange={(d, open) => {

        }}>
        <AccordionSummary className={`${classes.accordionSummary} text-capitalize`}
          expandIcon={<svg width="17" height="9" viewBox="0 0 17 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.49997 8.16235C8.03456 8.16318 7.57355 8.07228 7.14329 7.89483C6.71304 7.71738 6.32198 7.45687 5.99247 7.12819L0.205385 1.3411C0.0720034 1.20772 -0.00292969 1.02682 -0.00292969 0.838185C-0.00292969 0.649554 0.0720034 0.46865 0.205385 0.335268C0.338767 0.201886 0.519672 0.126953 0.708302 0.126953C0.896932 0.126953 1.07784 0.201886 1.21122 0.335268L6.9983 6.12235C7.39674 6.5203 7.93684 6.74382 8.49997 6.74382C9.0631 6.74382 9.6032 6.5203 10.0016 6.12235L15.7887 0.335268C15.9221 0.201886 16.103 0.126953 16.2916 0.126953C16.4803 0.126953 16.6612 0.201886 16.7946 0.335268C16.9279 0.46865 17.0029 0.649554 17.0029 0.838185C17.0029 1.02682 16.9279 1.20772 16.7946 1.3411L11.0075 7.12819C10.678 7.45687 10.2869 7.71738 9.85664 7.89483C9.42639 8.07228 8.96538 8.16318 8.49997 8.16235Z" fill="#404B63" />
          </svg>
          }
          aria-controls="panel1a-content"
          id="panel1a-header"
          onClick={() => setClicked(!clicked)}
        >
          <div>
            <Typography className={classes.heading} style={{ color: clicked ? '#181E2A' : '#FFFFFF' }} >{title}</Typography>
            {/* <Typography className={classes.heading} style={{ color: clicked ? '#181E2A' : (props.index === 0 ? '#181E2A' : '#FFFFFF') }} >{title}</Typography> */}
          </div>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          {children}
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
