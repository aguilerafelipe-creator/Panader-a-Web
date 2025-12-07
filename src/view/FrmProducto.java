package view;
import controller.ProductoController;
import controller.TipoProductoController;
import model.TipoProducto;
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.event.*;
import java.util.List;

public class FrmProducto extends JFrame {
    private ProductoController controller = new ProductoController();
    private TipoProductoController tipoController = new TipoProductoController();
    private DefaultTableModel model = new DefaultTableModel(new String[]{"ID","Nombre","Precio","TipoID"},0);
    private JTable table = new JTable(model);
    private JTextField txtNombre = new JTextField(15);
    private JTextField txtPrecio = new JTextField(7);
    private JComboBox<TipoProducto> cboTipo = new JComboBox<>();
    private JButton btnAgregar = new JButton("Agregar");
    private JButton btnActualizar = new JButton("Actualizar");
    private JButton btnEliminar = new JButton("Eliminar");
    private JButton btnLimpiar = new JButton("Limpiar");

    public FrmProducto(){
        setTitle("Gestionar Productos");
        setSize(700,450);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);

        JPanel p = new JPanel();
        p.add(new JLabel("Nombre:")); p.add(txtNombre);
        p.add(new JLabel("Precio:")); p.add(txtPrecio);
        p.add(new JLabel("Tipo:")); p.add(cboTipo);
        p.add(btnAgregar); p.add(btnActualizar); p.add(btnEliminar); p.add(btnLimpiar);
        add(p,"North");
        add(new JScrollPane(table),"Center");

        btnAgregar.addActionListener(e -> {
            String nombre = txtNombre.getText().trim();
            String pr = txtPrecio.getText().trim();
            TipoProducto t = (TipoProducto)cboTipo.getSelectedItem();
            if(nombre.isEmpty() || pr.isEmpty() || t==null) return;
            try{
                double precio = Double.parseDouble(pr);
                controller.insert(nombre,precio,t.getId());
                refresh();
                limpiar();
            }catch(NumberFormatException ex){ JOptionPane.showMessageDialog(this,"Precio inválido"); }
        });

        btnActualizar.addActionListener(e -> {
            int row = table.getSelectedRow();
            if(row>=0){
                int id = (int)model.getValueAt(row,0);
                String nombre = txtNombre.getText().trim();
                String pr = txtPrecio.getText().trim();
                TipoProducto t = (TipoProducto)cboTipo.getSelectedItem();
                if(nombre.isEmpty() || pr.isEmpty() || t==null) return;
                try{
                    double precio = Double.parseDouble(pr);
                    controller.update(id,nombre,precio,t.getId());
                    refresh();
                    limpiar();
                }catch(NumberFormatException ex){ JOptionPane.showMessageDialog(this,"Precio inválido"); }
            }
        });

        btnEliminar.addActionListener(e -> {
            int row = table.getSelectedRow();
            if(row>=0){
                int id = (int)model.getValueAt(row,0);
                controller.delete(id);
                refresh();
            }
        });

        table.addMouseListener(new java.awt.event.MouseAdapter(){
            public void mouseClicked(java.awt.event.MouseEvent e){
                int row = table.getSelectedRow();
                if(row>=0){
                    txtNombre.setText((String)model.getValueAt(row,1));
                    txtPrecio.setText(String.valueOf(model.getValueAt(row,2)));
                    int tipoId = (int)model.getValueAt(row,3);
                    // select type in combo
                    for(int i=0;i<cboTipo.getItemCount();i++){
                        if(cboTipo.getItemAt(i).getId()==tipoId){
                            cboTipo.setSelectedIndex(i); break;
                        }
                    }
                }
            }
        });

        btnLimpiar.addActionListener(e -> limpiar());

        loadTipos();
        refresh();
    }

    private void loadTipos(){
        cboTipo.removeAllItems();
        List<TipoProducto> lista = tipoController.getAll();
        for(TipoProducto t: lista) cboTipo.addItem(t);
    }

    private void refresh(){
        controller.fillTableModel(model);
    }
    private void limpiar(){
        txtNombre.setText("");
        txtPrecio.setText("");
        if(cboTipo.getItemCount()>0) cboTipo.setSelectedIndex(0);
    }
}
