import { makeStyles } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiOutlinedInput-root': {
            '& fieldset': {
                borderColor: '#D6D6D6',
                borderRadius: '5px',
            },
            '&:hover fieldset': {
                borderColor: '#D6D6D6',
            },
            '&.Mui-focused fieldset': {
                borderColor: '#1A8FE3',
            },
            '& .MuiOutlinedInput-input': {
                padding: '15px 18px',
                fontWeight: '400',
                fontSize: '15px',
                lineHeight: '26px',
                color: '#6B7177',
            },
            '& .MuiOutlinedInput-inputMultiline': {
                padding: '0 10px',
            }
        },
    },
    dropdown:{
        '& .MuiSelect-root': {
            padding: '10.91px 18px',
            fontWeight: '400',
            fontSize: '15px',
            lineHeight: '26px',
            color: '#6B7177',
        },
        '& fieldset': {
            borderColor: '#D6D6D6',
            borderRadius: '5px',
        },
        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#D6D6D6',
        },
        '& .Mui-focused': {
            '& fieldset': {
                borderColor: '#1A8FE3 !important',
            }
        }
    }
}));    
