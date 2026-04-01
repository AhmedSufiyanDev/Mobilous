import { makeStyles } from '@material-ui/core/styles';
export const useStyles = makeStyles((theme) => ({
    root: {
        // 'label + &': {
        //     marginTop: theme.spacing(3),
        // },
    },
    formControlWidth: {
        width: '70%',
        [theme.breakpoints.down('767')]: {
            width: '100%'
        }
    },
    input: {
        borderRadius: '10px !important',
        position: 'relative',
        backgroundColor: 'rgba(217, 217, 217, 0.3) !important',
        fontWeight: '400 !important',
        fontSize: '15px !important',
        padding: '14px 140px 14px 45px !important',
        color: 'rgba(0, 0, 0, 0.5) !important',
        transition: theme.transitions.create(['border-color', 'box-shadow']),
        [theme.breakpoints.down('767')]: {
            fontSize: '13px !important',
        }
    },
    boxStyle: {
        background: '#FFFFFF',
        border: '1px solid #D6D6D6',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing(2),
        boxShadow: '10px 10px 0px #E9F2FF',
        // width: '85%',
        [theme.breakpoints.down('767')]: {
            padding: '7px',
            flexFlow: 'column wrap',
            justifyContent: 'flex-start',
        }
    },
    drpdwnBtn: {
        background: '#1A8FE3',
        borderRadius: '10px',
        fontWeight: 700,
        fontSize: '15px',
        lineHeight: '20px',
        color: '#FFFFFF',
        textTransform: 'capitalize',
        padding: '13px 36px',
        '&:hover': {
            background: 'rgba(26, 143, 227, 0.7)',
        },
        [theme.breakpoints.down('767')]: {
            padding: '13px 36px',
            fontSize: '15px',
            width: '100%',
            marginTop: '10px',
        },
        [theme.breakpoints.down('1199')]: {
            padding: '13px 25px',
            fontSize: '15px',
        }
    },
    logosContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '36px',
        height: '35px',
        // width: '95%',
        [theme.breakpoints.down('1199')]: {
            marginBottom: '30px',
            marginTop: '56px',
        },
        [theme.breakpoints.down('767')]: {
            marginTop: '41px',
            marginBottom: '12px',
            height: '35px',
        }
    },
    logo: {
        // animation: '$fade 6s linear infinite',
        animation: '$fadeInOut 4000ms linear infinite',
        opacity: 0,
    },
    '@keyframes fadeInOut': {
        '0%': { opacity: 0 },
        '50%': { opacity: 1 },
        '100%': { opacity: 0 },
    },
}));    
