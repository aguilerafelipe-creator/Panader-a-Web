package view;
import controller.TipoProductoController;
import model.TipoProducto;
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.event.*;

public class FrmTipoProducto extends JFrame {
    private TipoProductoController controller = new TipoProductoController();
    private DefaultTableModel model = new DefaultTableModel(new String[]{"ID","Nombre"},0);
    private JTable table = new JTable(model);
    private JTextField txtNombre = new JTextField(20);
    private JButton btnAgregar = new JButton("Agregar");
    private JButton btnActualizar = new JButton("Actualizar");
    private JButton btnEliminar = new JButton("Eliminar");
    private JButton btnLimpiar = new JButton("Limpiar");

    public FrmTipoProducto(){
        setTitle("Gestionar Tipos de Producto");
        setSize(500,400);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        JPanel p = new JPanel();
        p.add(new JLabel("Nombre:"));
        p.add(txtNombre);
        p.add(btnAgregar);
        p.add(btnActualizar);
        p.add(btnEliminar);
        p.add(btnLimpiar);
        add(p, "North");
        add(new JScrollPane(table), "Center");

        btnAgregar.addActionListener(e -> {
            String nombre = txtNombre.getText().trim();
            if(!nombre.isEmpty()){
                controller.insert(nombre);
                refresh();
                limpiar();
            }
        });
        btnActualizar.addActionListener(e -> {
            int row = table.getSelectedRow();
            if(row>=0){
                int id = (int)model.getValueAt(row,0);
                String nombre = txtNombre.getText().trim();
                if(!nombre.isEmpty()){
                    controller.update(id,nombre);
                    refresh();
                    limpiar();
                }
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
        btnLimpiar.addActionListener(e -> limpiar());

        table.addMouseListener(new MouseAdapter(){
            public void mouseClicked(MouseEvent e){
                int row = table.getSelectedRow();
                if(row>=0){
                    txtNombre.setText((String)model.getValueAt(row,1));
                }
            }
        });

        refresh();
    }

    private void refresh(){
        controller.fillTableModel(model);
    }
    private void limpiar(){
        txtNombre.setText("");
    }
}
