import React from 'react';

const EmailTemplate = ({
    ticketNumber,
    incidentType,
    urgency,
    message,
    userName,
    date
}) => {
    // Inline styles for email compatibility
    const styles = {
        container: {
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            backgroundColor: '#fdf2f8', // pink-50
            padding: '40px',
            borderRadius: '16px',
            textAlign: 'center',
            color: '#334155' // slate-700
        },
        card: {
            backgroundColor: '#ffffff',
            padding: '30px',
            borderRadius: '16px',
            boxShadow: '0 4px 6px rgba(236, 72, 153, 0.1)',
            maxWidth: '600px',
            margin: '0 auto',
            border: '1px solid #fbcfe8' // pink-200
        },
        header: {
            borderBottom: '2px solid #fbcfe8',
            paddingBottom: '20px',
            marginBottom: '20px'
        },
        title: {
            color: '#be185d', // pink-700
            fontSize: '24px',
            margin: '0 0 10px 0'
        },
        ticket: {
            backgroundColor: '#fce7f3', // pink-100
            color: '#be185d', // pink-700
            padding: '5px 10px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
            display: 'inline-block'
        },
        section: {
            marginBottom: '15px',
            textAlign: 'left'
        },
        label: {
            fontWeight: 'bold',
            color: '#db2777', // pink-600
            fontSize: '14px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        },
        value: {
            fontSize: '16px',
            marginTop: '5px',
            lineHeight: '1.5'
        },
        messageBox: {
            backgroundColor: '#fff1f2', // rose-50
            borderLeft: '4px solid #f43f5e', // rose-500
            padding: '15px',
            marginTop: '5px',
            fontStyle: 'italic'
        },
        footer: {
            marginTop: '30px',
            fontSize: '12px',
            color: '#94a3b8' // slate-400
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h1 style={styles.title}>🚨 Nuevo Reporte de Berrinche</h1>
                    <span style={styles.ticket}>Ticket #{ticketNumber}</span>
                </div>

                <div style={styles.section}>
                    <div style={styles.label}>Crimen Reportado:</div>
                    <div style={styles.value}>{incidentType}</div>
                </div>

                <div style={styles.section}>
                    <div style={styles.label}>Nivel de Drama:</div>
                    <div style={styles.value}>
                        {urgency === '¡S.O.S!' || urgency === '¡Ayuda!' ? '🔥 ' : '☁️ '}
                        {urgency}
                    </div>
                </div>

                <div style={styles.section}>
                    <div style={styles.label}>Demandante:</div>
                    <div style={styles.value}>{userName}</div>
                </div>

                <div style={styles.section}>
                    <div style={styles.label}>Declaración Oficial:</div>
                    <div style={styles.messageBox}>
                        "{message}"
                    </div>
                </div>

                <div style={styles.footer}>
                    <p>Enviado desde el <strong>Portal de Love ❤️</strong></p>
                    <p>{date}</p>
                </div>
            </div>
        </div>
    );
};

export default EmailTemplate;
