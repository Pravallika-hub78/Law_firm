// pages/AIAssistant.jsx
import React from 'react';
import { Edit3, Search, Layers, Plug } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/AI/Sidebar';
import Topbar from '../components/AI/Topbar';
import Card from '../components/AI/Card';
import Backbutton from '../components/AI/Backbutton';
import { containerStyle, mainStyle, contentStyle, gridStyle } from '../styles/AI/AiassistantStyles';

const AIAssistant = () => {
  const navigate = useNavigate();

  const cardsData = [
    {
      icon: <Edit3 size={20} />,
      title: 'AI Drafting Workspace',
      description: 'Generate petitions, notices, affidavits, and legal drafts using AI.',
      features: [
        'Save AI-generated drafts',
        'Attach draft to a case',
        'View draft inside Case Detail'
      ],
      buttonText: 'Open Drafting Workspace',
      onButtonClick: () => navigate('/AIDrafting')
    },
    {
      icon: <Search size={20} />,
      title: 'AI Research Assistance',
      description: 'Smart legal research with case laws, judgments, and precedents.',
      features: [
        'Judgment summaries',
        'Relevant precedents',
        'Section & Act references'
      ],
      buttonText: 'Start Research',
      onButtonClick: () => navigate('/aichat')
    },
  ];

  return (
    <div style={containerStyle}>
      <Sidebar activeLink="ai-assistant" />

      <div style={mainStyle}>
        <Topbar title="AI Legal Assistant" tagText="AI Powered" />

        <main style={contentStyle}>
          <div style={gridStyle}>
            {cardsData.map((card, index) => (
              <Card
                key={index}
                icon={card.icon}
                title={card.title}
                description={card.description}
                features={card.features}
                buttonText={card.buttonText}
                tag={card.tag}
                onButtonClick={card.onButtonClick}
              />
            ))}
          </div>
        </main>
      </div>

      
    </div>
  );
};

export default AIAssistant;