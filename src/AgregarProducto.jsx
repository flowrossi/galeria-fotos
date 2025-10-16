import { Box, Button, Stack, TextField, Typography, Avatar } from '@mui/material'
import React from 'react'
import { ulid } from 'ulid'
import { PhotoCamera } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

export const AgregarProducto = ({ agregarFoto }) => {
    const navigate = useNavigate()

    const [form, setForm] = React.useState({
      id: ulid(),
      titulo: '',
      fecha: new Date().toISOString().split('T')[0],
      imagen: '',
      descripcion: '',
    })

    const [imagenPreview, setImagenPreview] = React.useState(null)

    const handleFileChange = (event) => {
      const file = event.target.files[0]
      if (file) {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader()
          reader.onload = (e) => {
            setImagenPreview(e.target.result)
            setForm({...form, imagen: e.target.result})
          }
          reader.readAsDataURL(file)
        } else {
          alert('Por favor selecciona un archivo de imagen válido')
        }
      }
    }

    const handleSubmit = () => {
      console.log('=== INICIANDO GUARDADO ===')
      console.log('Form data:', form)
      
      const fotoData = {
        ...form,
        id: ulid(),
        imagen: form.imagen || 'https://via.placeholder.com/400x300/cccccc/666666?text=Sin+Imagen'
      }
      
      console.log('Foto data a guardar:', fotoData)
      console.log('Función agregarFoto:', agregarFoto)
      
      try {
        agregarFoto(fotoData)
        console.log('Foto guardada exitosamente')
        alert('¡Foto guardada exitosamente!')
        navigate('/')
      } catch (error) {
        console.error('Error al guardar foto:', error)
        alert('Error al guardar la foto. Inténtalo de nuevo.')
      }
      
      console.log('=== FIN GUARDADO ===')
    }

    return (
        <div style={{
            maxWidth: '800px', 
            margin: '0 auto', 
            padding: '20px',
            backgroundColor: '#f8f9fa',
            minHeight: '100vh'
        }}>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                marginBottom: '30px',
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '12px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                border: '1px solid #e1e8ed'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        backgroundColor: '#e74c3c',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '18px',
                        fontWeight: 'bold'
                    }}>
                        ➕
                    </div>
                    <div>
                        <h1 style={{ 
                            margin: 0, 
                            color: '#2c3e50', 
                            fontSize: '24px',
                            fontWeight: '700'
                        }}>Agregar Nueva Foto</h1>
                        <p style={{ 
                            margin: '4px 0 0 0', 
                            color: '#7f8c8d', 
                            fontSize: '14px',
                            fontWeight: '500'
                        }}>
                            Completa los datos de tu foto
                        </p>
                    </div>
                </div>
            </div>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                border: '1px solid #e1e8ed'
            }}>
                <Box
                    component="form"
                    sx={{ '& > :not(style)': { m: 1, width: '100%' } }}
                    noValidate
                    autoComplete="off"
                >
                    <Stack direction={'column'} spacing={3}>
                        <TextField 
                            id="titulo" 
                            label="Título de la Foto" 
                            variant="outlined" 
                            value={form.titulo}
                            onChange={(e) => setForm({...form, titulo: e.target.value})}
                        />

                        <TextField 
                            id="fecha" 
                            label="Fecha" 
                            variant="outlined" 
                            type="date"
                            value={form.fecha}
                            onChange={(e) => setForm({...form, fecha: e.target.value})}
                        />

                        <TextField 
                            id="descripcion" 
                            label="Descripción" 
                            variant="outlined" 
                            multiline 
                            rows={3}
                            value={form.descripcion}
                            onChange={(e) => setForm({...form, descripcion: e.target.value})}
                        />

                        <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '16px', 
                            width: '100%',
                            padding: '24px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '8px',
                            border: '2px solid #e74c3c',
                            boxShadow: '0 2px 8px rgba(231, 76, 60, 0.1)'
                        }}>
                            <Typography variant="subtitle1" style={{ 
                                fontWeight: 'bold', 
                                color: '#2c3e50',
                                textAlign: 'center'
                            }}>
                                📸 Seleccionar Imagen (Opcional)
                            </Typography>
                            
                            <input
                                accept="image/*"
                                style={{ display: 'none' }}
                                id="imagen-upload"
                                type="file"
                                onChange={handleFileChange}
                            />
                            <label htmlFor="imagen-upload">
                                <Button
                                    variant="outlined"
                                    component="span"
                                    startIcon={<PhotoCamera />}
                                    style={{ 
                                        width: '100%',
                                        padding: '12px',
                                        borderRadius: '12px',
                                        borderColor: '#e74c3c',
                                        color: '#e74c3c',
                                        fontWeight: '600',
                                        textTransform: 'none'
                                    }}
                                >
                                    📷 Subir Imagen desde Dispositivo
                                </Button>
                            </label>

                            {imagenPreview && (
                                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                                    <Typography variant="body2" style={{ marginBottom: '10px' }}>
                                        Vista previa:
                                    </Typography>
                                    <Avatar
                                        src={imagenPreview}
                                        sx={{ width: 200, height: 200, margin: '0 auto' }}
                                        variant="rounded"
                                    />
                                </div>
                            )}

                            <TextField 
                                id="imagen-url" 
                                label="O ingresar URL de imagen" 
                                variant="outlined" 
                                value={form.imagen}
                                onChange={(e) => {
                                    setForm({...form, imagen: e.target.value})
                                    setImagenPreview(e.target.value)
                                }}
                                placeholder="https://ejemplo.com/imagen.jpg"
                            />
                        </div>
                    </Stack>
                    
                    <div style={{ 
                        display: 'flex', 
                        gap: '16px', 
                        justifyContent: 'center',
                        marginTop: '32px',
                        paddingTop: '24px',
                        borderTop: '1px solid #ecf0f1'
                    }}>
                        <Button 
                            variant='outlined' 
                            onClick={() => navigate('/')}
                            style={{
                                padding: '12px 32px',
                                borderRadius: '24px',
                                borderColor: '#95a5a6',
                                color: '#7f8c8d',
                                fontWeight: '600',
                                textTransform: 'none',
                                fontSize: '14px'
                            }}
                        >
                            Cancelar
                        </Button>
                        <Button 
                            variant='contained' 
                            onClick={handleSubmit}
                            disabled={!form.titulo}
                            style={{
                                padding: '12px 32px',
                                borderRadius: '24px',
                                backgroundColor: '#e74c3c',
                                color: 'white',
                                fontWeight: '600',
                                textTransform: 'none',
                                fontSize: '14px',
                                boxShadow: '0 4px 12px rgba(231, 76, 60, 0.3)'
                            }}
                        >
                            💾 Guardar Foto
                        </Button>
                    </div>
                </Box>
            </div>
        </div>
    )
}