import { makeStyles } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme) => ({
    flexBox: {
        display: 'flex',
        flexDirection: 'column',
        [theme.breakpoints.up('xs')]: {
            flexDirection: 'column',
        },
        [theme.breakpoints.up('sm')]: {
            flexDirection: 'row',
        },
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        }
    },    
    bannerBtn: {
        width: '100%',
        background: '#1A8FE3',
        borderRadius: '10px',
        fontWeight: 700,
        fontSize: '15px',
        lineHeight: '20px',
        color: '#FFFFFF',
        textTransform: 'capitalize',
        padding: '13px 36px',
        '&:hover': {
            backgroundColor: 'rgba(0, 192, 173, 0.8)',
        },
    }
}));    
