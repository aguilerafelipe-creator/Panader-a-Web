package model.dao;
import java.util.List;
import model.Producto;

public interface ProductoDAO {
    void insert(Producto p);
    void update(Producto p);
    void delete(int id);
    Producto getById(int id);
    List<Producto> getAll();
}
