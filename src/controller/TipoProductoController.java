package controller;
import model.TipoProducto;
import model.dao.TipoProductoDAO;
import model.dao.TipoProductoDAOImpl;
import javax.swing.table.DefaultTableModel;
import java.util.List;

public class TipoProductoController {
    private TipoProductoDAO dao = new TipoProductoDAOImpl();

    public void insert(String nombre){
        TipoProducto t = new TipoProducto();
        t.setNombre(nombre);
        dao.insert(t);
    }
    public void update(int id, String nombre){
        TipoProducto t = new TipoProducto(id,nombre);
        dao.update(t);
    }
    public void delete(int id){
        dao.delete(id);
    }
    public TipoProducto getById(int id){
        return dao.getById(id);
    }
    public void fillTableModel(DefaultTableModel model){
        model.setRowCount(0);
        List<TipoProducto> lista = dao.getAll();
        for(TipoProducto t: lista){
            model.addRow(new Object[]{t.getId(), t.getNombre()});
        }
    }
    public List<TipoProducto> getAll(){
        return dao.getAll();
    }
}
