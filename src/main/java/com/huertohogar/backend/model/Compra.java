package com.huertohogar.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Entity
@Table(name = "compra")
public class Compra {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String correoUsuario;
    private Integer descuento;

    // Dirección de entrega
    private String calle;
    private String comuna;
    private String departamento;
    private String indicaciones;
    private String region;
    private Integer envio;

    private Boolean esPrimerPedido;
    private String estado;
    private String estadoPago;
    private LocalDateTime fechaCreacion;
    private String idUsuario;

    // Información del cliente
    private String nombreCliente;
    private String apellidosCliente;
    private String correoCliente;

    private String metodoPago;
    private String notas;
    private String numeroOrden;
    private Integer porcentajeDescuento;
    private Integer subtotal;
    private Integer total;
    private Integer totalProductos;

    // Lista de productos comprados
    @OneToMany(cascade = CascadeType.ALL)
    private List<DetalleProducto> productos;
}

