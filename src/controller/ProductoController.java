package controller;
import model.Producto;
import model.dao.ProductoDAO;
import model.dao.ProductoDAOImpl;
import javax.swing.table.DefaultTableModel;
import java.util.List;

public class ProductoController {
    private ProductoDAO dao = new ProductoDAOImpl();

    public void insert(String nombre,double precio,int idTipo){
        Producto p = new Producto(0,nombre,precio,idTipo);
        dao.insert(p);
    }
    public void update(int id,String nombre,double precio,int idTipo){
        Producto p = new Producto(id,nombre,precio,idTipo);
        dao.update(p);
    }
    public void delete(int id){
        dao.delete(id);
    }
    public Producto getById(int id){
        return dao.getById(id);
    }
    public void fillTableModel(DefaultTableModel model){
        model.setRowCount(0);
        List<Producto> lista = dao.getAll();
        for(Producto p: lista){
            model.addRow(new Object[]{p.getId(), p.getNombre(), p.getPrecio(), p.getIdTipo()});
        }
    }
    public List<Producto> getAll(){
        return dao.getAll();
    }
}
