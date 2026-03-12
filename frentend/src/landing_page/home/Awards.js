import React from 'react';
function Awards() {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <img src='media/images/largestBroker.svg'></img>
                </div>
                <div className='col-6'>
                    <h1 style={{paddingTop:'60px'}}>Largest stock broker in India </h1>
                    <p>2+million zerodha clients contribute to over 15% of alll retail order<br></br>
                      volume in india daily by trading and investing in:</p>

                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                        <li>Future and Options</li><br></br>
                         <li>commodoity derivatives</li><br></br>
                          <li>Currency derivatives</li><br></br>
                    </ul>
                        </div>
                        <div className='col-6'>
                        <ul>
                            <li>Stocks & IPOs</li><br></br>
                             <li>Direct mutual funds</li><br></br>
                            <li>Bonds and Govt,Securities</li><br></br>
                        </ul>
                        </div>
                    </div>

                    <img src='media/images/pressLogos.png' style={{width:'80%'}}></img>
                    
                </div>
            </div>
        </div>
    );
}

export default Awards;