import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TableModule } from "primeng/table";
import { IconFieldModule } from "primeng/iconfield";
import { InputIconModule } from "primeng/inputicon";
import { InputTextModule } from "primeng/inputtext";
import { MultiSelect } from "primeng/multiselect";
import { Select } from "primeng/select";
import { Tag } from "primeng/tag";
import { FormsModule, Validators } from '@angular/forms';
import { ButtonModule } from "primeng/button";
import { DialogModule } from "primeng/dialog";
import { ToastModule } from "primeng/toast";
import { MessageService } from "primeng/api";
import { ReactiveFormsModule, FormBuilder } from "@angular/forms";
import { FloatLabelModule } from "primeng/floatlabel";
import { CheckboxModule } from "primeng/checkbox";
import { CONTENT_LIST } from "../../../domain/constants/content-list.constants";

interface Users {
  id: number;
  name: string;
  email: string;
  status: string;
  username: string;
  groups: string;
  roles: string;
}

interface UserMaintenanceTableColumn {
  field: string;
  header: string;
  sortable: boolean;
  textAlign?: 'left' | 'right' | 'center';
  filterable: boolean;
  filterType: 'text' | 'multi-select' | 'single-select' | 'none';
  filterInputWidth?: string; // follow tailwindcss convention
  filterShowMenu: boolean;
  filterOptions?: string[]; // for select and multi-select types
}

@Component({
  selector: "app-users",
  standalone: true,
  imports: [CommonModule,
    TableModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MultiSelect,
    Select,
    Tag,
    FormsModule,
    ButtonModule,
    DialogModule,
    ToastModule,
    FloatLabelModule,
    ReactiveFormsModule,
    CheckboxModule,
  ],
  templateUrl: './users.html',
  providers: [MessageService],
})
export class UsersComponent implements OnInit {

  private messageService = inject(MessageService);
  private fb = inject(FormBuilder);

  users: Users[] = [];
  tableColumns: UserMaintenanceTableColumn[] = [];
  rolesOptions: string[] = [];
  groupsOptions: string[] = [];
  statusOptions: string[] = [];
  CONTENT_LIST = CONTENT_LIST;
  rowsAmountOptions = [10, 25, 50, 100];

  hasEditDeleteAccess = true; //should come from user permissions in a real app

  displayEditUserDialog = false;
  displayDeleteUserDialog = false;
  displayAddUserDialog = false;

  editUserForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    userName: ['', Validators.required],
    phone: ['', Validators.required],
    status: ['', Validators.required],
    groups: ['', Validators.required],
  })

  addUserForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  })

  permissionsHeaders = ['dashboard', 'reports', 'users', 'chat']; //should be dynamic in a real app

  //this should be like the container of the all permissions of a user
  //combination of the 'groups' and 'roles'
  compilationOfPermissions = [ //need to make an interface for this or something
    {
      name: 'admin', permissions: [
        { module: 'dashboard', view: true, access: true },
        { module: 'reports', view: true, access: true },
        { module: 'users', view: true, access: true },
        { module: 'chat', view: true, access: true }
      ]
    },
    {
      name: 'affiliate', permissions: [
        { module: 'dashboard', view: true, access: false },
        { module: 'reports', view: true, access: true },
        { module: 'users', view: true, access: true },
        { module: 'chat', view: true, access: true }
      ]
    },
    {
      name: 'editor', permissions: [
        { module: 'dashboard', view: true, access: false },
        { module: 'reports', view: true, access: false },
        { module: 'users', view: false, access: false },
        { module: 'chat', view: false, access: false }
      ]
    }
  ];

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
   * the arrangement of the columns is dictated by the order of the array
   * so if i want id to be the last column, just put it at the end of the array
   */
  initializeTableColumns() {
    this.tableColumns = [
      { field: 'id', header: 'ID', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[90px]', filterShowMenu: true },
      { field: 'username', header: 'Username', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[150px]', filterShowMenu: true },
      { field: 'name', header: 'Name', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[150px]', filterShowMenu: true },
      { field: 'email', header: 'Email', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[200px]', filterShowMenu: true },
      { field: 'groups', header: 'Groups', sortable: true, filterable: true, filterType: 'multi-select', filterInputWidth: 'w-[200px]', filterShowMenu: false, filterOptions: this.groupsOptions },
      { field: 'status', header: 'Status', sortable: true, filterable: true, filterType: 'single-select', filterInputWidth: 'w-[100px]', filterShowMenu: false, filterOptions: this.statusOptions },
      { field: 'roles', header: 'Roles', sortable: true, filterable: true, filterType: 'multi-select', filterInputWidth: 'w-[200px]', filterShowMenu: false, filterOptions: this.rolesOptions },
      { field: 'actions', header: 'Actions', sortable: false, filterable: false, filterType: 'none', textAlign: 'center', filterShowMenu: false },
    ];
  }

  getAllRoles() {
    this.users.forEach((user) => {
      if (!this.rolesOptions.includes(user.roles)) {
        this.rolesOptions.push(user.roles);
      }
    });
  }

  getAllGroups() {
    this.users.forEach((user) => {
      if (!this.groupsOptions.includes(user.groups)) {
        this.groupsOptions.push(user.groups);
      }
    });
  }

  getAllStatuses() {
    this.users.forEach((user) => {
      if (!this.statusOptions.includes(user.status)) {
        this.statusOptions.push(user.status);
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
    this.displayEditUserDialog = true; 
  }

  deleteUser(userId: number) {
    console.log(`Delete user with ID: ${userId}`);
    this.displayDeleteUserDialog = true; 
  }

  confirmEditUser() {
    // Implement the actual edit logic here 
    this.displayEditUserDialog = false;
    this.messageService.add({ severity: 'info', summary: 'User Edited', detail: 'The user has been successfully edited.', life: 4000 });
  }

  confirmDeleteUser() {
    // Implement the actual delete logic here 
    this.displayDeleteUserDialog = false;
    this.messageService.add({ severity: 'error', summary: 'User Deleted', detail: 'The user has been successfully deleted.', life: 4000 });
  }
}
