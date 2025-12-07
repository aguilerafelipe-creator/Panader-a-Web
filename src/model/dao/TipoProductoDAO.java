package model.dao;
import java.util.List;
import model.TipoProducto;

public interface TipoProductoDAO {
    void insert(TipoProducto t);
    void update(TipoProducto t);
    void delete(int id);
    TipoProducto getById(int id);
    List<TipoProducto> getAll();
}
