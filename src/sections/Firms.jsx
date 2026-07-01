import React from 'react';
import { motion } from 'framer-motion';
import './Firms.css';

const Firms = () => {
  const firms = [
    {
      title: 'Contracting Firms',
      list: ['Core Engineering', 'Creative Construction Pvt. Ltd.']
    },
    {
      title: 'Manufacturing Firms',
      list: ['C&C Tradelinks LLP', 'Core Multiventures Pvt. Ltd.']
    },
    {
      title: 'Trading Firms',
      list: ['Creative Electric and Hardware', 'Core Colours']
    }
  ];

  return (
    <section className="firms-section section-padding bg-muted">
      <div className="container">
        <motion.div 
          className="firms-header text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Firms</h2>
        </motion.div>

        <div className="firms-grid">
          {firms.map((firm, index) => (
            <motion.div 
              key={firm.title}
              className="firm-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3>{firm.title}</h3>
              <div className="divider"></div>
              <ul>
                {firm.list.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Firms;
