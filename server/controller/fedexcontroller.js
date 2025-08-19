import axios from 'axios';

import dotenv from 'dotenv';
dotenv.config();


const fedexauth = async () => {


    try {
        const inputpayload = {
            grant_type: 'client_credentials',
            client_id: process.env.FEDEX_API_KEY,
            client_secret: process.env.FEDEX_SECRET_KEY
        }
        const headers = {
            'Content-Type': 'application/x-www-form-urlencoded',

        }
        const response = await axios.post(' https://apis-sandbox.fedex.com/oauth/token', inputpayload,
            { headers: headers }
        );

        return response.data;

    }
    catch (err) {
        console.error('FedEx Auth Error:', err.response?.data || err.message);
    }
};

class FedExcontroller {
    static fedextrackingshipment = async (req, res) => {
        const {trackingid} = req.body;
        
     

        const a = await fedexauth();
        const inputPayload = {
            includeDetailedScans: true,
            trackingInfo: [

                {
                    trackingNumberInfo: {
                        trackingNumber:trackingid
                        
                    }
                    
                }
               
            ]


        }
        const headers = {
            'content-type': ' application/json',
            'x-locale': 'en_US',
            'Authorization': `Bearer ${a.access_token}`
        }
            const response = await axios.post(' https://apis-sandbox.fedex.com/track/v1/trackingnumbers',inputPayload, { headers:headers}
    );
    const q=response.data.output.completeTrackResults[0].trackResults[0].scanEvents.map(item =>(
        {
        eventDescription:item.eventDescription,
        city:item.scanLocation.city
     } )
    )
    res.send(q)

    };
}

export default FedExcontroller;
