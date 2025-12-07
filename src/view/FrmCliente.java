package view;
import controller.ProductoController;
import controller.TipoProductoController;
import model.TipoProducto;
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.event.*;
import java.util.List;

public class FrmCliente extends JFrame {
    private ProductoController controller = new ProductoController();
    private TipoProductoController tipoController = new TipoProductoController();
    private DefaultTableModel model = new DefaultTableModel(new String[]{"ID","Nombre","Precio","TipoID"},0);
    private JTable table = new JTable(model);
    private JComboBox<TipoProducto> cboFiltro = new JComboBox<>();
    private JButton btnFiltrar = new JButton("Filtrar");
    private JButton btnActualizar = new JButton("Actualizar");

    public FrmCliente(){
        setTitle("Catálogo de Productos - Cliente");
        setSize(700,450);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);

        JPanel p = new JPanel();
        p.add(new JLabel("Filtrar por tipo:"));
        p.add(cboFiltro);
        p.add(btnFiltrar);
        p.add(btnActualizar);
        add(p,"North");
        add(new JScrollPane(table),"Center");

        loadTipos();
        refresh();

        btnFiltrar.addActionListener(e -> {
            TipoProducto t = (TipoProducto)cboFiltro.getSelectedItem();
            if(t==null) return;
            model.setRowCount(0);
            for(var pdt : controller.getAll()){
                if(pdt.getIdTipo() == t.getId()){
                    model.addRow(new Object[]{pdt.getId(), pdt.getNombre(), pdt.getPrecio(), pdt.getIdTipo()});
                }
            }
        });

        btnActualizar.addActionListener(e -> refresh());
    }

    private void loadTipos(){
        cboFiltro.removeAllItems();
        List<TipoProducto> lista = tipoController.getAll();
        cboFiltro.addItem(new TipoProducto(0,"--Todos--"));
        for(TipoProducto t: lista) cboFiltro.addItem(t);
    }

    private void refresh(){
        model.setRowCount(0);
        controller.fillTableModel(model);
    }
}
