import React, { useState } from 'react'
import { Button, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { NavLink } from 'react-router-dom';

export const Seccion = ({ items, eliminarProducto }) => {

    const handleDelete = (id) => {
        console.log('Eliminando directamente:', id);
        if (window.confirm('¿Estás seguro de que quieres eliminar esta foto?')) {
            eliminarProducto(id)
        }
    };

    return (
        <div style={{ 
            maxWidth: '1200px', 
            margin: '0 auto', 
            padding: '20px',
            backgroundColor: '#f8f9fa',
            minHeight: '100vh'
        }}>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '40px',
                backgroundColor: 'white',
                padding: '24px 32px',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                border: '1px solid #f1f3f4'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        backgroundColor: '#e74c3c',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '20px',
                        fontWeight: 'bold'
                    }}>
                        📸
                    </div>
                    <div>
                        <h1 style={{ 
                            margin: 0, 
                            color: '#2c3e50', 
                            fontSize: '28px',
                            fontWeight: '700'
                        }}>Galería de Fotos</h1>
                        <p style={{ 
                            margin: '4px 0 0 0', 
                            color: '#7f8c8d', 
                            fontSize: '14px',
                            fontWeight: '500'
                        }}>
                            {items.length} {items.length === 1 ? 'foto' : 'fotos'} guardadas
                        </p>
                    </div>
                </div>
                <Button 
                    component={NavLink} 
                    to="/agregarProducto" 
                    variant="contained" 
                    style={{ 
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: '24px',
                        fontWeight: '600',
                        textTransform: 'none',
                        fontSize: '14px',
                        boxShadow: '0 4px 12px rgba(231, 76, 60, 0.3)'
                    }}
                >
                    + Agregar Foto
                </Button>
            </div>
            <div style={{ 
                columns: '4',
                columnGap: '20px',
                padding: '20px 0',
                maxWidth: '1400px',
                margin: '0 auto'
            }}
            className="pinterest-masonry"
            >
                {items.map((item) => (
                    <div 
                        key={item.id} 
                        className='pinterest-card' 
                        style={{ 
                            display: 'inline-block',
                            width: '100%',
                            marginBottom: '20px',
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                            breakInside: 'avoid'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.15)';
                            // Mostrar botones
                            const buttonsContainer = e.currentTarget.querySelector('[data-buttons]');
                            if (buttonsContainer) {
                                buttonsContainer.style.opacity = '1';
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                            // Ocultar botones
                            const buttonsContainer = e.currentTarget.querySelector('[data-buttons]');
                            if (buttonsContainer) {
                                buttonsContainer.style.opacity = '0';
                            }
                        }}
                    >
                        <div style={{ position: 'relative', width: '100%' }}>
                            <img 
                                style={{ 
                                    width: "100%", 
                                    height: "auto", 
                                    display: 'block',
                                    borderRadius: '16px 16px 0 0'
                                }} 
                                src={item.imagen} 
                                alt={item.titulo}
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/400x300/cccccc/666666?text=Error+de+Imagen'
                                }}
                                onLoad={(e) => {
                                    console.log('Imagen cargada correctamente:', item.titulo)
                                }}
                            />
                            <div 
                                data-buttons
                                style={{ 
                                    position: 'absolute', 
                                    top: '12px', 
                                    right: '12px', 
                                    display: 'flex', 
                                    gap: '8px',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease'
                                }}
                            >
                                <IconButton 
                                    aria-label="delete" 
                                    onClick={() => handleDelete(item.id)} 
                                    size="small" 
                                    style={{ 
                                        backgroundColor: 'rgba(255,255,255,0.9)',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                                    }}
                                >
                                    <DeleteIcon style={{ color: '#e74c3c', fontSize: '18px' }} />
                                </IconButton>
                                <IconButton 
                                    aria-label="edit" 
                                    component={NavLink} 
                                    to={`/editarProducto/${item.id}`} 
                                    size="small" 
                                    style={{ 
                                        backgroundColor: 'rgba(255,255,255,0.9)',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                                    }}
                                >
                                    <EditIcon style={{ color: '#3498db', fontSize: '18px' }} />
                                </IconButton>
                            </div>
                        </div>
                        <div style={{ 
                            padding: '16px 20px 20px 20px', 
                            backgroundColor: 'white'
                        }}>
                            <h3 style={{ 
                                margin: '0 0 8px 0', 
                                fontSize: '16px', 
                                fontWeight: '600',
                                color: '#2c3e50',
                                lineHeight: '1.3',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                            }}>{item.titulo}</h3>
                            
                            {item.descripcion && (
                                <p style={{ 
                                    margin: '0 0 12px 0', 
                                    color: '#7f8c8d', 
                                    fontSize: '14px',
                                    lineHeight: '1.4',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden'
                                }}>{item.descripcion}</p>
                            )}
                            
                            <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'space-between',
                                marginTop: '12px'
                            }}>
                                <span style={{ 
                                    color: '#95a5a6', 
                                    fontSize: '12px',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}>
                                    📅 {new Date(item.fecha).toLocaleDateString('es-ES', { 
                                        day: 'numeric', 
                                        month: 'short' 
                                    })}
                                </span>
                                
                                <div style={{
                                    display: 'flex',
                                    gap: '4px'
                                }}>
                                    <span style={{
                                        backgroundColor: '#ecf0f1',
                                        color: '#7f8c8d',
                                        padding: '2px 8px',
                                        borderRadius: '12px',
                                        fontSize: '11px',
                                        fontWeight: '500'
                                    }}>
                                        Foto
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
