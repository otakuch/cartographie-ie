import React, { useState, useRef, useCallback, useEffect } from 'react';
import { data } from '../data/actors';

/**
 * Cartographie interactive des acteurs français non étatiques de l'IE
 * Composant principal avec visualisation en réseau
 */
const IEMap = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [hoveredEntity, setHoveredEntity] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef(null);

  // Dimensions du canvas SVG
  const baseWidth = 1400;
  const baseHeight = 750;
  const centerX = baseWidth / 2;
  const centerY = baseHeight / 2 - 20;
  const categoryRadius = 160;
  const entityRadius = 320;

  // Thème dynamique
  const theme = {
    bg: darkMode ? '#0D0D1A' : '#F0F4F8',
    bgGradient: darkMode 
      ? 'radial-gradient(ellipse at center, #151528 0%, #0D0D1A 100%)' 
      : 'radial-gradient(ellipse at center, #FFFFFF 0%, #E8EDF2 100%)',
    text: darkMode ? '#E8E8F0' : '#1A1A2E',
    textMuted: darkMode ? '#6B7280' : '#6B7280',
    cardBg: darkMode ? 'rgba(20, 20, 40, 0.95)' : 'rgba(255, 255, 255, 0.98)',
    cardBorder: darkMode ? 'rgba(0, 212, 170, 0.3)' : 'rgba(0, 0, 0, 0.1)',
    line: darkMode ? '#1E3A5F' : '#CBD5E1',
    lineActive: darkMode ? '#00D4AA' : '#0EA5E9',
    nodeBg: darkMode ? '#1A1A2E' : '#FFFFFF',
    nodeStroke: darkMode ? '#2D3748' : '#E2E8F0'
  };

  // Calcul de la position des catégories (cercle autour du centre)
  const getCategoryPosition = (index, total) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    return {
      x: centerX + Math.cos(angle) * categoryRadius,
      y: centerY + Math.sin(angle) * categoryRadius,
      angle
    };
  };

  // Calcul de la position des entités (réparties autour de leur catégorie)
  const getEntityPosition = (catIndex, entityIndex, totalEntities, totalCategories) => {
    const catAngle = (catIndex * 2 * Math.PI) / totalCategories - Math.PI / 2;
    const spreadAngle = (2 * Math.PI) / totalCategories * 0.85;
    const startAngle = catAngle - spreadAngle / 2;
    const entityAngle = totalEntities > 1 
      ? startAngle + (entityIndex * spreadAngle) / (totalEntities - 1)
      : catAngle;
    
    const radiusOffset = (entityIndex % 3) * 20 - 20;
    
    return {
      x: centerX + Math.cos(entityAngle) * (entityRadius + radiusOffset),
      y: centerY + Math.sin(entityAngle) * (entityRadius + radiusOffset),
      angle: entityAngle
    };
  };

  // Gestion du zoom à la molette
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setTransform(prev => ({
      ...prev,
      scale: Math.min(Math.max(prev.scale * delta, 0.3), 3)
    }));
  }, []);

  // Gestion du déplacement (pan)
  const handleMouseDown = useCallback((e) => {
    if (e.target.closest('.no-pan')) return;
    setIsPanning(true);
    setStartPan({ x: e.clientX - transform.x, y: e.clientY - transform.y });
  }, [transform]);

  const handleMouseMove = useCallback((e) => {
    if (!isPanning) return;
    setTransform(prev => ({
      ...prev,
      x: e.clientX - startPan.x,
      y: e.clientY - startPan.y
    }));
  }, [isPanning, startPan]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  // Contrôles de zoom
  const resetView = () => setTransform({ x: 0, y: 0, scale: 1 });
  const zoomIn = () => setTransform(prev => ({ ...prev, scale: Math.min(prev.scale * 1.2, 3) }));
  const zoomOut = () => setTransform(prev => ({ ...prev, scale: Math.max(prev.scale / 1.2, 0.3) }));

  // Ajout de l'écouteur de molette
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, [handleWheel]);

  // Filtrage par recherche
  const filteredData = searchQuery
    ? {
        ...data,
        categories: data.categories.map(cat => ({
          ...cat,
          entities: cat.entities.filter(e => 
            e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (e.president && e.president.toLowerCase().includes(searchQuery.toLowerCase()))
          )
        })).filter(cat => cat.entities.length > 0)
      }
    : data;

  const totalCategories = data.categories.length;
  const totalEntities = data.categories.reduce((sum, cat) => sum + cat.entities.length, 0);

  // Styles des boutons de zoom
  const zoomBtnStyle = {
    background: 'none',
    border: 'none',
    color: theme.text,
    fontSize: '1rem',
    cursor: 'pointer',
    padding: '6px 12px',
    borderRadius: '4px',
    transition: 'background 0.2s ease'
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: theme.bgGradient,
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      color: theme.text,
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <header style={{
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: `1px solid ${theme.line}`,
        background: darkMode ? 'rgba(13, 13, 26, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        zIndex: 100,
        flexShrink: 0,
        gap: '16px',
        flexWrap: 'wrap'
      }}>
        <div>
          <h1 style={{
            margin: 0,
            fontSize: '1.25rem',
            fontWeight: 600,
            letterSpacing: '-0.01em'
          }}>
            <span style={{ color: '#00D4AA' }}>Cartographie</span> des acteurs français non étatiques de l'IE
          </h1>
          <p style={{
            margin: '2px 0 0',
            fontSize: '0.75rem',
            color: theme.textMuted
          }}>
            {totalEntities} acteurs · {totalCategories} familles · {data.metadata.date}
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Barre de recherche */}
          <div className="no-pan" style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                border: `1px solid ${theme.line}`,
                borderRadius: '8px',
                padding: '8px 12px 8px 32px',
                color: theme.text,
                fontSize: '0.85rem',
                width: '180px',
                outline: 'none'
              }}
            />
            <span style={{
              position: 'absolute',
              left: '10px',
              fontSize: '0.9rem',
              opacity: 0.5
            }}>🔍</span>
          </div>

          {/* Contrôles de zoom */}
          <div style={{
            display: 'flex',
            gap: '4px',
            padding: '4px',
            background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
            borderRadius: '8px'
          }}>
            <button onClick={zoomOut} style={zoomBtnStyle} title="Dézoomer">−</button>
            <button onClick={resetView} style={{...zoomBtnStyle, fontSize: '0.7rem', padding: '6px 10px'}} title="Réinitialiser">
              {Math.round(transform.scale * 100)}%
            </button>
            <button onClick={zoomIn} style={zoomBtnStyle} title="Zoomer">+</button>
          </div>
          
          {/* Bouton mode sombre/clair */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="no-pan"
            style={{
              background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              color: theme.text,
              cursor: 'pointer',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            {darkMode ? '☀️' : '🌙'} {darkMode ? 'Jour' : 'Nuit'}
          </button>
        </div>
      </header>

      {/* Zone de canvas principale */}
      <div 
        ref={containerRef}
        style={{
          flex: 1,
          position: 'relative',
          cursor: isPanning ? 'grabbing' : 'grab',
          overflow: 'hidden'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <svg 
          viewBox={`0 0 ${baseWidth} ${baseHeight}`}
          style={{ 
            width: '100%', 
            height: '100%',
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
            transformOrigin: 'center center',
            transition: isPanning ? 'none' : 'transform 0.1s ease-out'
          }}
        >
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Grille de fond */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={theme.line} strokeWidth="0.5" strokeOpacity="0.3"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Lignes de connexion - centre vers catégories */}
          {filteredData.categories.map((cat, catIndex) => {
            const catPos = getCategoryPosition(catIndex, totalCategories);
            const isActive = hoveredCategory === cat.id;
            return (
              <line
                key={`center-line-${cat.id}`}
                x1={centerX}
                y1={centerY}
                x2={catPos.x}
                y2={catPos.y}
                stroke={isActive ? cat.color : theme.line}
                strokeWidth={isActive ? 2 : 1}
                strokeDasharray={isActive ? "none" : "4,4"}
                style={{ transition: 'all 0.3s ease' }}
              />
            );
          })}

          {/* Lignes de connexion - catégories vers entités */}
          {filteredData.categories.map((cat, catIndex) => {
            const catPos = getCategoryPosition(catIndex, totalCategories);
            return cat.entities.map((entity, entityIndex) => {
              const entityPos = getEntityPosition(catIndex, entityIndex, cat.entities.length, totalCategories);
              const isHovered = hoveredEntity === entity.id;
              const isCatHovered = hoveredCategory === cat.id;
              return (
                <line
                  key={`entity-line-${entity.id}`}
                  x1={catPos.x}
                  y1={catPos.y}
                  x2={entityPos.x}
                  y2={entityPos.y}
                  stroke={isHovered || isCatHovered ? cat.color : theme.line}
                  strokeWidth={isHovered ? 2 : 1}
                  strokeOpacity={isHovered || isCatHovered ? 0.8 : 0.4}
                  style={{ transition: 'all 0.2s ease' }}
                />
              );
            });
          })}

          {/* Nœud central */}
          <g>
            <circle
              cx={centerX}
              cy={centerY}
              r={50}
              fill={theme.nodeBg}
              stroke="#00D4AA"
              strokeWidth="3"
              filter="url(#glow)"
            />
            <circle
              cx={centerX}
              cy={centerY}
              r={40}
              fill="none"
              stroke="#00D4AA"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
            <text
              x={centerX}
              y={centerY - 6}
              textAnchor="middle"
              fill={theme.text}
              fontSize="12"
              fontWeight="600"
            >
              Intelligence
            </text>
            <text
              x={centerX}
              y={centerY + 10}
              textAnchor="middle"
              fill={theme.text}
              fontSize="12"
              fontWeight="600"
            >
              économique
            </text>
          </g>

          {/* Nœuds des catégories */}
          {filteredData.categories.map((cat, catIndex) => {
            const pos = getCategoryPosition(catIndex, totalCategories);
            const isHovered = hoveredCategory === cat.id;
            return (
              <g 
                key={cat.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                className="no-pan"
              >
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isHovered ? 38 : 34}
                  fill={theme.nodeBg}
                  stroke={cat.color}
                  strokeWidth={isHovered ? 3 : 2}
                  filter={isHovered ? "url(#glow)" : "none"}
                  style={{ transition: 'all 0.2s ease' }}
                />
                <text
                  x={pos.x}
                  y={pos.y + 5}
                  textAnchor="middle"
                  fontSize="20"
                >
                  {cat.icon}
                </text>
                <foreignObject
                  x={pos.x - 55}
                  y={pos.y + 42}
                  width="110"
                  height="36"
                >
                  <div style={{
                    textAlign: 'center',
                    fontSize: '9px',
                    fontWeight: '600',
                    color: cat.color,
                    lineHeight: 1.2
                  }}>
                    {cat.shortName}
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Nœuds des entités */}
          {filteredData.categories.map((cat, catIndex) => {
            return cat.entities.map((entity, entityIndex) => {
              const pos = getEntityPosition(catIndex, entityIndex, cat.entities.length, totalCategories);
              const isHovered = hoveredEntity === entity.id;
              const isSelected = selectedEntity?.id === entity.id;
              
              return (
                <g
                  key={entity.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredEntity(entity.id)}
                  onMouseLeave={() => setHoveredEntity(null)}
                  onClick={() => setSelectedEntity(entity)}
                  className="no-pan"
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isHovered || isSelected ? 26 : 22}
                    fill={theme.nodeBg}
                    stroke={isHovered || isSelected ? cat.color : theme.nodeStroke}
                    strokeWidth={isHovered || isSelected ? 2.5 : 1.5}
                    filter={isHovered || isSelected ? "url(#softGlow)" : "none"}
                    style={{ transition: 'all 0.15s ease' }}
                  />
                  {/* Icône bâtiment */}
                  <g transform={`translate(${pos.x - 7}, ${pos.y - 7})`}>
                    <rect x="2" y="5" width="10" height="9" fill="none" stroke={isHovered || isSelected ? cat.color : theme.textMuted} strokeWidth="1.2" rx="1"/>
                    <rect x="4" y="7" width="1.5" height="1.5" fill={isHovered || isSelected ? cat.color : theme.textMuted}/>
                    <rect x="8" y="7" width="1.5" height="1.5" fill={isHovered || isSelected ? cat.color : theme.textMuted}/>
                    <rect x="4" y="10" width="1.5" height="1.5" fill={isHovered || isSelected ? cat.color : theme.textMuted}/>
                    <rect x="8" y="10" width="1.5" height="1.5" fill={isHovered || isSelected ? cat.color : theme.textMuted}/>
                  </g>
                  {/* Label de l'entité */}
                  <foreignObject
                    x={pos.x - 45}
                    y={pos.y + 28}
                    width="90"
                    height="32"
                  >
                    <div style={{
                      textAlign: 'center',
                      fontSize: '7.5px',
                      fontWeight: '500',
                      color: isHovered || isSelected ? cat.color : theme.text,
                      lineHeight: 1.2,
                      transition: 'color 0.2s ease',
                      wordWrap: 'break-word'
                    }}>
                      {entity.name}
                    </div>
                  </foreignObject>
                </g>
              );
            });
          })}
        </svg>

        {/* Panneau de détails */}
        {selectedEntity && (
          <DetailPanel 
            entity={selectedEntity}
            category={data.categories.find(c => c.entities.some(e => e.id === selectedEntity.id))}
            onClose={() => setSelectedEntity(null)}
            theme={theme}
            darkMode={darkMode}
          />
        )}

        {/* Instructions */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '16px',
          background: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
          borderRadius: '8px',
          padding: '8px 12px',
          fontSize: '0.65rem',
          color: theme.textMuted,
          backdropFilter: 'blur(10px)',
          lineHeight: 1.5
        }}>
          <div>🖱️ Glisser pour déplacer</div>
          <div>🔍 Molette pour zoomer</div>
          <div>👆 Clic pour les détails</div>
        </div>
      </div>

      {/* Légende des catégories - en bas */}
      <div style={{
        padding: '10px 24px',
        background: darkMode ? 'rgba(13, 13, 26, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        borderTop: `1px solid ${theme.line}`,
        display: 'flex',
        justifyContent: 'center',
        gap: '28px',
        flexWrap: 'wrap',
        flexShrink: 0
      }}>
        {data.categories.map(cat => (
          <div 
            key={cat.id}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              cursor: 'pointer',
              opacity: hoveredCategory && hoveredCategory !== cat.id ? 0.4 : 1,
              transition: 'opacity 0.2s ease'
            }}
            onMouseEnter={() => setHoveredCategory(cat.id)}
            onMouseLeave={() => setHoveredCategory(null)}
          >
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: cat.color,
              boxShadow: `0 0 6px ${cat.color}60`
            }} />
            <span style={{ fontSize: '0.75rem', fontWeight: '500' }}>{cat.shortName}</span>
            <span style={{ 
              fontSize: '0.65rem', 
              color: theme.textMuted,
              background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              padding: '1px 5px',
              borderRadius: '8px'
            }}>
              {cat.entities.length}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={{
        padding: '8px 24px',
        background: darkMode ? '#0A0A14' : '#E8EDF2',
        borderTop: `1px solid ${theme.line}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.65rem',
        color: theme.textMuted,
        flexShrink: 0,
        flexWrap: 'wrap',
        gap: '8px'
      }}>
        <div>
          Document réalisé par <strong style={{ color: theme.text }}>{data.metadata.author}</strong> — {data.metadata.date} — « Tous droits réservés »
        </div>
        <div style={{ maxWidth: '600px', textAlign: 'right' }}>
          Précisions : cette cartographie n'a pas vocation à inclure les formations en IE (EGE, EEIE, Ihedn...), les acteurs régionaux, les CCI, ainsi que les cabinets d'IE (Adit, Forward...).
        </div>
      </footer>
    </div>
  );
};

/**
 * Composant panneau de détails pour une entité
 */
const DetailPanel = ({ entity, category, onClose, theme, darkMode }) => {
  if (!entity || !category) return null;

  return (
    <div 
      className="no-pan"
      style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        width: '320px',
        maxHeight: 'calc(100% - 40px)',
        background: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        borderRadius: '16px',
        padding: '18px',
        zIndex: 200,
        backdropFilter: 'blur(20px)',
        boxShadow: darkMode 
          ? '0 0 40px rgba(0, 212, 170, 0.15), 0 20px 40px rgba(0,0,0,0.4)' 
          : '0 20px 40px rgba(0,0,0,0.15)',
        overflow: 'auto'
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          border: 'none',
          color: theme.textMuted,
          fontSize: '1.1rem',
          cursor: 'pointer',
          padding: '4px 10px',
          borderRadius: '6px',
          lineHeight: 1
        }}
      >
        ×
      </button>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '10px'
      }}>
        <span style={{ fontSize: '1.1rem' }}>{category.icon}</span>
        <span style={{
          padding: '3px 10px',
          background: `${category.color}20`,
          color: category.color,
          borderRadius: '12px',
          fontSize: '0.65rem',
          fontWeight: '600'
        }}>
          {category.shortName}
        </span>
      </div>
      
      <h2 style={{
        margin: '0 0 8px',
        fontSize: '1.1rem',
        fontWeight: '600',
        color: theme.text,
        lineHeight: 1.3,
        paddingRight: '30px'
      }}>
        {entity.name}
      </h2>
      
      <p style={{
        margin: '0 0 14px',
        fontSize: '0.8rem',
        color: theme.textMuted,
        lineHeight: 1.5
      }}>
        {entity.description}
      </p>
      
      <div style={{ display: 'grid', gap: '8px' }}>
        {entity.president && (
          <InfoRow 
            label="Dirigeant(e)" 
            value={entity.president} 
            color={category.color}
            darkMode={darkMode}
          />
        )}
        {entity.vicePresident && (
          <InfoRow 
            label="Vice-président(e)" 
            value={entity.vicePresident}
            darkMode={darkMode}
          />
        )}
        {entity.employees && (
          <InfoRow 
            label="Effectif / Membres" 
            value={entity.employees}
            darkMode={darkMode}
          />
        )}
        {entity.year && (
          <InfoRow 
            label="Création" 
            value={entity.year}
            darkMode={darkMode}
          />
        )}
        {entity.social && (
          <InfoRow 
            label="Réseaux sociaux" 
            value={entity.social}
            darkMode={darkMode}
          />
        )}
        {entity.note && (
          <div style={{
            padding: '8px 12px',
            background: `${category.color}15`,
            borderRadius: '8px',
            fontSize: '0.75rem',
            fontStyle: 'italic',
            color: theme.textMuted,
            borderLeft: `3px solid ${category.color}`
          }}>
            💡 {entity.note}
          </div>
        )}
        
        {entity.website && entity.website !== 'Inexistant' && (
          <a
            href={entity.website.startsWith('http') ? entity.website : `https://${entity.website}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '10px 14px',
              background: `linear-gradient(135deg, ${category.color}, ${category.color}CC)`,
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '0.8rem',
              fontWeight: '500',
              marginTop: '4px'
            }}
          >
            🔗 Visiter le site web
          </a>
        )}
      </div>
    </div>
  );
};

/**
 * Composant ligne d'information
 */
const InfoRow = ({ label, value, color, darkMode }) => (
  <div style={{
    padding: '8px 12px',
    background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
    borderRadius: '8px',
    borderLeft: color ? `3px solid ${color}` : 'none'
  }}>
    <div style={{ 
      fontSize: '0.6rem', 
      color: '#6B7280', 
      textTransform: 'uppercase', 
      letterSpacing: '0.05em', 
      marginBottom: '2px' 
    }}>
      {label}
    </div>
    <div style={{ fontSize: '0.8rem', fontWeight: '500' }}>
      {value}
    </div>
  </div>
);

export default IEMap;
