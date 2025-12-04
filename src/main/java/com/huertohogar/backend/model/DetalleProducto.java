package com.huertohogar.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "detalle_producto")
public class DetalleProducto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String idProducto;
    private String nombre;
    private String imagen;
    private Integer precio;
    private Integer cantidad;
    private Integer subtotal;
}

