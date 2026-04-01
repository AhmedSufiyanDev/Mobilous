import React, { useState, useEffect } from 'react';
import "../scss/general.scss";
import { Loader } from '../../../components';

const Product = (props) => {
    const [iframeLoadError, setIframeLoadError] = useState(false);
    const [iframeLoading, setIframeLoading] = useState(false);
    const [iUrl, setIUrl] = useState('');

    useEffect(() => {
        if (props?.location?.state?.url) {
            setIframeLoading(true);
            setIUrl(props?.location?.state?.url);
        }
        setInterval(() => {
            setIframeLoading(false)
        }, 1000);

    }, [props?.location?.state?.url]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    const handleError = () => {
        setIframeLoadError(true);
    }

    return (
        <>
            {
                iframeLoading ? <Loader />
                :
                <div>
                    {iframeLoadError && <div>Error loading iframe</div>}
                    {!iframeLoadError &&
                        // <div style={{margin: '0px auto'}}>
                        <div className='iframe-height' style={{}}>
                            <iframe
                                // src="https://tryp.ae/"
                                src={iUrl}
                                style="border:0;" allowfullscreen=""
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                onError={handleError}
                                title="Website Preview"
                            >
                                Your browser does not support iframes.
                            </iframe>
                        </div>
                        // </div>
                    }
                </div>
            }
        </>
    );
}

export default Product;
