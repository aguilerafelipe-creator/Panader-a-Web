package view;
import javax.swing.*;
import java.awt.event.*;

public class FrmAdmin extends JFrame {
    private JButton btnTipos = new JButton("Gestionar Tipos");
    private JButton btnProductos = new JButton("Gestionar Productos");
    private JButton btnClienteView = new JButton("Abrir vista Cliente");

    public FrmAdmin(){
        setTitle("Panel Administrador");
        setSize(350,120);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JPanel p = new JPanel();
        p.add(btnTipos);
        p.add(btnProductos);
        p.add(btnClienteView);
        add(p);

        btnTipos.addActionListener(e -> {
            new FrmTipoProducto().setVisible(true);
        });
        btnProductos.addActionListener(e -> {
            new FrmProducto().setVisible(true);
        });
        btnClienteView.addActionListener(e -> {
            new FrmCliente().setVisible(true);
        });
    }

    public static void main(String[] args){
        // set simple look and feel
        try { UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName()); } catch(Exception e){}
        SwingUtilities.invokeLater(() -> new FrmAdmin().setVisible(true));
    }
}
