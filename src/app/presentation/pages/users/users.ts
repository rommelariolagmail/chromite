import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TableModule } from "primeng/table";
import { IconFieldModule } from "primeng/iconfield";
import { InputIconModule } from "primeng/inputicon";
import { InputTextModule } from "primeng/inputtext";
import { MultiSelect } from "primeng/multiselect";
import { Select } from "primeng/select";
import { Tag } from "primeng/tag";

interface Users {
  id: number;
  name: string;
  email: string;
  status: string;
  username: string;
  groups: string;
  roles: string;
}

interface TableColumn {
  field: string;
  header: string;
  sortable: boolean;
  textAlign?: 'left' | 'right' | 'center';
}

@Component({
  selector: "app-users",
  standalone: true,
  imports: [CommonModule, TableModule, IconFieldModule, InputIconModule, InputTextModule, MultiSelect, Select, Tag],
  templateUrl: './users.html',
})
export class UsersComponent implements OnInit {

  users: Users[] = [];
  tableColumns: TableColumn[] = [];
  roles: string[] = [];
  groups: string[] = [];
  status: string[] = [];

  hasEditDeleteAccess = true; //should come from user permissions in a real app

  ngOnInit() {
    this.loadUsers();
    this.getAllRoles();
    this.getAllGroups();
    this.getAllStatuses();
    this.initializeTableColumns();
  }


  loadUsers() {
    /**
     * By default, PrimeNG’s p-table filtering is designed for primitive values (string, number, Date).
     * When a row field is an array (e.g. roles: string[] or roles: Role[]), 
     * the built-in filters don’t know how to compare properly, 
     * because they try to run indexOf, toLowerCase, etc. on the whole array.
     */
    this.users = [
      { id: 1, username: 'qwe', groups: 'admin, apiliyet1', roles: 'printer, writer', name: 'John Doe', email: 'john.doe@example.com', status: 'Pending' },
      { id: 2, username: 'qwe', groups: 'cashier, apiliyet2', roles: 'printer, editor', name: 'Jane Smith', email: 'jane.smith@example.com', status: 'Deleted' },
      { id: 3, username: 'ewf', groups: 'cashier, apiliyet3', roles: 'printer, wizard', name: 'Alice Johnson', email: 'alice.johnson@example.com', status: 'Banned' },
      { id: 4, username: 'd', groups: 'cashier, apiliyet', roles: 'printer, fighter', name: 'Bob Brown', email: 'bob.brown@example.com', status: 'Hacked' },
      { id: 5, username: 'vxdczx', groups: 'cashier, role2', roles: 'printer, mage', name: 'Carol White', email: 'carol.white@example.com', status: 'Inactive' },
      { id: 6, username: 'asdasd', groups: 'bagger, role2', roles: 'printer', name: 'David Green', email: 'david.green@example.com', status: 'Active' },
      { id: 7, username: 'xcvxc', groups: 'bagger, role2', roles: 'printer, deleter', name: 'Eve Black', email: 'eve.black@example.com', status: 'Active' },
      { id: 8, username: '324refd', groups: 'bagger, apiliyet', roles: 'printer', name: 'Frank Blue', email: 'frank.blue@example.com', status: 'Inactive' },
      { id: 9, username: 'hgnb', groups: 'bagger, apiliyet', roles: 'printer', name: 'Grace Yellow', email: 'grace.yellow@example.com', status: 'Active' },
      { id: 10, username: 'rtefdvc', groups: 'admin, apiliyet', roles: 'printer', name: 'Henry Orange', email: 'henry.orange@example.com', status: 'Inactive' },
      { id: 11, username: 'werfd', groups: 'admin, apiliyet', roles: 'printer', name: 'Ivy Purple', email: 'ivy.purple@example.com', status: 'Active' },
      { id: 12, username: 'qwerfsdv', groups: 'admin, apiliyet', roles: 'printer', name: 'Jack Gray', email: 'jack.gray@example.com', status: 'Active' },
      { id: 13, username: '45yhtrb', groups: 'admin, apiliyet', roles: 'printer', name: 'Kate Silver', email: 'kate.silver@example.com', status: 'Inactive' },
      { id: 14, username: '23ewfds', groups: 'admin, apiliyet', roles: 'printer', name: 'Liam Brooks', email: 'liam.brooks@example.com', status: 'Active' },
      { id: 15, username: 'ewqrtyu', groups: 'admin, apiliyet', roles: 'printer', name: 'Sophia Clark', email: 'sophia.clark@example.com', status: 'Inactive' },
      { id: 16, username: 'bdfcb', groups: 'admin, apiliyet', roles: 'printer', name: 'Noah Wright', email: 'noah.wright@example.com', status: 'Active' },
      { id: 17, username: 'jlkhh', groups: 'admin, apiliyet', roles: 'printer', name: 'Olivia Scott', email: 'olivia.scott@example.com', status: 'Active' },
      { id: 18, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Ethan Turner', email: 'ethan.turner@example.com', status: 'Inactive' },
      { id: 19, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Ava Mitchell', email: 'ava.mitchell@example.com', status: 'Active' },
      { id: 20, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Mason Evans', email: 'mason.evans@example.com', status: 'Inactive' },
      { id: 21, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Isabella Perez', email: 'isabella.perez@example.com', status: 'Active' },
      { id: 22, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'James Ramirez', email: 'james.ramirez@example.com', status: 'Inactive' },
      { id: 23, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Mia Hughes', email: 'mia.hughes@example.com', status: 'Active' },
      { id: 24, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Benjamin Foster', email: 'benjamin.foster@example.com', status: 'Inactive' },
      { id: 25, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Charlotte Simmons', email: 'charlotte.simmons@example.com', status: 'Active' },
      { id: 26, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Elijah Gray', email: 'elijah.gray@example.com', status: 'Inactive' },
      { id: 27, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Amelia Murphy', email: 'amelia.murphy@example.com', status: 'Active' },
      { id: 28, username: '', groups: 'admin, apiliyet', roles: 'printer', name: 'Henry Rivera', email: 'henry.rivera@example.com', status: 'Inactive' },
      // Add more user objects as needed
    ];
  }

  /**
   * should i add the primeNg `showMenu` property here? to make it dynamic..
   * for example is yung id, di naman need ata ng showmenu nyan...
   */
  /**
   * the arrangement of the is dictated by the order of the array
   * so if i want id to be the last column, just put it at the end of the array
   */
  initializeTableColumns() {
    this.tableColumns = [
      { field: 'id', header: 'ID', sortable: true },
      { field: 'status', header: 'Status', sortable: true },
      { field: 'username', header: 'Username', sortable: true },
      { field: 'name', header: 'Name', sortable: true },
      { field: 'email', header: 'Email', sortable: true },
      { field: 'groups', header: 'Groups', sortable: true },
      { field: 'roles', header: 'Roles', sortable: true },
      { field: 'actions', header: 'Actions', sortable: false, textAlign: 'center' },
    ];
  }

  getAllRoles() {
    this.users.forEach((user) => {
      if (!this.roles.includes(user.roles)) {
        this.roles.push(user.roles);
      }
    });
  }

  getAllGroups() {
    this.users.forEach((user) => {
      if (!this.groups.includes(user.groups)) {
        this.groups.push(user.groups);
      }
    });
  }

  getAllStatuses() {
    this.users.forEach((user) => {
      if (!this.status.includes(user.status)) {
        this.status.push(user.status);
      }
    });
  }

  //i think i need to make an enum for this
  getSeverity(status: string) {
    switch (status.toLocaleLowerCase()) {
      case 'inactive':
        return 'danger';
      case 'active':
        return 'success';
      default:
        return 'secondary';
    }
  }

  editUser(userId: number) {
    console.log(`Edit user with ID: ${userId}`);
    //need to open a dialog containing all the editable fields
    // Implement edit logic here
  }

  deleteUser(userId: number) {
    console.log(`Delete user with ID: ${userId}`);
    //need to open a confirmation dialog before deleting
    // Implement delete logic here
  }
}
