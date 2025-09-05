import React from 'react';
import './Thumbnail.css';

const Thumbnail = () => {
    return (
        <div className="thumbnail-container">
            <div className="thumbnail-content">
                <h1 className="thumbnail-title">Test</h1>
                
                <div className="test-list">
                    <h2 className="test-subtitle">Test</h2>
                    <ul className="test-items">
                        <li className="test-item">A1</li>
                        <li className="test-item">B2</li>
                        <li className="test-item">C3</li>
                        <li className="test-item">D4</li>
                    </ul>
                </div>

                <div className="divider"></div>

                <div className="test-section">
                    <h2 className="test-subtitle">Test</h2>
                    {/* Add additional content here if needed */}
                </div>
            </div>
        </div>
    );
};

export default Thumbnail;