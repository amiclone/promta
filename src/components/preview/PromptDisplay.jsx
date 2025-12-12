import React, { useState } from 'react';
import { Button } from '../ui/Button';
import './PromptDisplay.css';

export const PromptDisplay = ({ prompt }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!prompt) return;
        navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!prompt) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>Ready to Create</h3>
                <p>Fill out the form on the left to generate a direct, hallucination-free prompt.</p>
            </div>
        );
    }

    return (
        <div className="prompt-display">
            <div className="prompt-header">
                <h3>Generated Prompt</h3>
                <Button
                    size="sm"
                    variant="secondary"
                    onClick={handleCopy}
                >
                    {copied ? 'Copied! ✅' : 'Copy to Clipboard 📋'}
                </Button>
            </div>

            <div className="prompt-content">
                <pre>{prompt}</pre>
            </div>

            <div className="prompt-tips">
                <h4>💡 Why this works</h4>
                <ul>
                    <li><strong>Role:</strong> Sets the AI's perspective</li>
                    <li><strong>Context:</strong> Reduces ambiguity</li>
                    <li><strong>Constraints:</strong> Prevents unwanted output</li>
                </ul>
            </div>
        </div>
    );
};
