package com.huertohogar.backend.repository;

import com.huertohogar.backend.model.Compra;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompraRepository extends JpaRepository<Compra, Long> {
    List<Compra> findByCorreoUsuario(String correoUsuario);
}
