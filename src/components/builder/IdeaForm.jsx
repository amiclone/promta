import React from 'react';
import { Input, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';

export const IdeaForm = ({ values, onChange, onGenerate, onReset }) => {
    const handleChange = (field) => (e) => {
        onChange(field, e.target.value);
    };

    return (
        <div className="idea-form">
            <div className="form-section">
                <h3>1. The Core Idea</h3>
                <Textarea
                    placeholder="What do you want to achieve? e.g. 'I need a python script to scrape a website'"
                    value={values.objective}
                    onChange={handleChange('objective')}
                    className="main-objective"
                />
            </div>

            <div className="form-grid">
                <div className="form-section">
                    <h3>2. Role / Persona</h3>
                    <Input
                        placeholder="e.g. Senior Python Developer"
                        value={values.role}
                        onChange={handleChange('role')}
                    />
                </div>
                <div className="form-section">
                    <h3>3. Format</h3>
                    <Input
                        placeholder="e.g. Markdown, Python Code, Bullet Points"
                        value={values.format}
                        onChange={handleChange('format')}
                    />
                </div>
            </div>

            <div className="form-section">
                <h3>4. Context (Optional)</h3>
                <Textarea
                    placeholder="Any background info? e.g. 'Using BeautifulSoup, target is static HTML'"
                    value={values.context}
                    onChange={handleChange('context')}
                    style={{ minHeight: '80px' }}
                />
            </div>

            <div className="form-section">
                <h3>5. Constraints (Optional)</h3>
                <Textarea
                    placeholder="What to avoid? e.g. 'Do not use Selenium'"
                    value={values.constraints}
                    onChange={handleChange('constraints')}
                    style={{ minHeight: '80px' }}
                />
            </div>

            <div className="action-area" style={{ gap: '1rem' }}>
                <Button
                    variant="ghost"
                    onClick={onReset}
                >
                    Reset
                </Button>
                <Button
                    variant="primary"
                    size="lg"
                    onClick={onGenerate}
                    className="generate-btn"
                    disabled={!values.objective}
                >
                    ✨ Generate Perfect Prompt
                </Button>
            </div>
        </div>
    );
};
