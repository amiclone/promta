import { useState } from 'react';
import './App.css';
import { IdeaForm } from './components/builder/IdeaForm';
import { PromptDisplay } from './components/preview/PromptDisplay';
import { generatePrompt } from './lib/promptEngine';
import './components/builder/IdeaForm.css'; // Importing styles here for simplicity
import './components/preview/PromptDisplay.css';

function App() {
  const [formData, setFormData] = useState({
    objective: '',
    role: '',
    context: '',
    constraints: '',
    format: ''
  });

  const [generatedPrompt, setGeneratedPrompt] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerate = () => {
    const prompt = generatePrompt(formData);
    setGeneratedPrompt(prompt);
  };

  const handleReset = () => {
    setFormData({
      objective: '',
      role: '',
      context: '',
      constraints: '',
      format: ''
    });
    setGeneratedPrompt('');
  };

  return (
    <div className="app-shell container">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">✨</span>
          <h1>Prompt Wizard</h1>
        </div>
        <p className="subtitle">Craft crystal-clear prompts for any AI.</p>
      </header>

      <main className="main-content">
        <div className="glass-panel builder-section">
          <h2>Builder</h2>
          <IdeaForm
            values={formData}
            onChange={handleInputChange}
            onGenerate={handleGenerate}
            onReset={handleReset}
          />
        </div>

        <div className="glass-panel preview-section">
          <h2>Preview</h2>
          <PromptDisplay prompt={generatedPrompt} />
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2025 Prompt Wizard • Designed for clarity</p>
      </footer>
    </div>
  );
}

export default App;
